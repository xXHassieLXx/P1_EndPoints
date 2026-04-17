const { Router } = require("express");
const productModel = require("../models/products");

const router = Router();

const normalizeBody = (req) => {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") {
    try {
      const parsed = JSON.parse(req.body);
      if (parsed && typeof parsed === "object") return parsed;
    } catch (error) {
      return {};
    }
  }
  return {};
};

const toNumber = (value) => {
  if (typeof value === "number") return Number.isFinite(value) ? value : undefined;
  if (typeof value === "string") {
    const trimmed = value.trim();
    if (trimmed === "") return undefined;
    const parsed = Number(trimmed);
    return Number.isFinite(parsed) ? parsed : undefined;
  }
  return undefined;
};

// ============================================
// GET - OBTENER PRODUCTOS
// ============================================

// Obtener todos los productos
// URL: GET http://localhost:3000/api/products
router.get("/", (req, res) => {
  const products = productModel.getAll();
  res.json(products);
});

// Obtener producto por id
// URL: GET http://localhost:3000/api/products/1
// Ejemplo: GET http://localhost:3000/api/products/3
router.get("/:id", (req, res) => {
  const product = productModel.getById(Number(req.params.id));
  if (!product) return res.status(404).json({ message: "Producto no encontrado" });
  res.json(product);
});

// ============================================
// POST - CREAR NUEVO PRODUCTO
// ============================================

// Crear un nuevo producto
// URL: POST http://localhost:3000/api/products
// Body ejemplo (JSON):
/*
  {
  "image": "iphone-14.jpg",
  "productName": "iPhone 14",
  "description": "Smartphone flagship",
  "price": 22999.00,
  "stock": 25,
  "categoryId": 1,
  "brandId": 4
  }
*/
router.post("/", (req, res) => {
  const body = normalizeBody(req);
  const { image, productName, description, price, stock, categoryId, brandId } = body;
  const normalizedPrice = toNumber(price);
  const normalizedStock = toNumber(stock);
  const normalizedCategoryId = toNumber(categoryId);
  const normalizedBrandId = toNumber(brandId);
  
  // Validación detallada de campos requeridos
  const missingFields = [];
  if (!image) missingFields.push("image");
  if (!productName) missingFields.push("productName");
  if (!description) missingFields.push("description");
  if (normalizedPrice === undefined) missingFields.push("price");
  if (normalizedStock === undefined) missingFields.push("stock");
  if (normalizedCategoryId === undefined) missingFields.push("categoryId");
  if (normalizedBrandId === undefined) missingFields.push("brandId");
  
  if (missingFields.length > 0) {
    return res.status(400).json({
      message: `Campos faltantes o inválidos: ${missingFields.join(", ")}`,
      requiredFields: {
        image: "string (ej: 'iphone-14.jpg')",
        productName: "string (ej: 'iPhone 14')",
        description: "string",
        price: "number (ej: 22999.00)",
        stock: "number (ej: 25)",
        categoryId: "number (ej: 1)",
        brandId: "number (ej: 4)"
      },
      hint: "En Postman usa Body > raw > JSON y header Content-Type: application/json. Si mandas text/plain, el contenido debe ser JSON válido.",
      contentTypeReceived: req.headers["content-type"] || "sin content-type",
      receivedBody: body,
    });
  }

  const newProduct = productModel.create({
    image,
    productName,
    description,
    price: normalizedPrice,
    stock: normalizedStock,
    categoryId: normalizedCategoryId,
    brandId: normalizedBrandId
  });

  res.status(201).json({
    message: "Producto creado exitosamente",
    data: newProduct
  });
});

// ============================================
// PATCH - ACTUALIZAR PRODUCTO
// ============================================

// Actualizar un producto por su ID
// URL: PATCH http://localhost:3000/api/products/:id
// Ejemplo: PATCH http://localhost:3000/api/products/1
// Body ejemplo (JSON) - solo envía los campos que deseas actualizar:
/*
{
  "productName": "Smart TV 65\"",
  "price": 15999.99,
  "stock": 10
}
*/
router.patch("/:id", (req, res) => {
  const id = Number(req.params.id);
  const product = productModel.getById(id);

  if (!product) {
    return res.status(404).json({ message: "Producto no encontrado" });
  }

  const body = normalizeBody(req);
  const { image, productName, description, price, stock, categoryId, brandId } = body;
  const normalizedPrice = toNumber(price);
  const normalizedStock = toNumber(stock);
  const normalizedCategoryId = toNumber(categoryId);
  const normalizedBrandId = toNumber(brandId);
  
  const updatedProduct = productModel.update(id, {
    ...(image && { image }),
    ...(productName && { productName }),
    ...(description && { description }),
    ...(normalizedPrice !== undefined && { price: normalizedPrice }),
    ...(normalizedStock !== undefined && { stock: normalizedStock }),
    ...(normalizedCategoryId !== undefined && { categoryId: normalizedCategoryId }),
    ...(normalizedBrandId !== undefined && { brandId: normalizedBrandId })
  });

  res.json({
    message: "Producto actualizado exitosamente",
    data: updatedProduct
  });
});

// ============================================
// DELETE - ELIMINAR PRODUCTO
// ============================================

// Eliminar un producto por su ID
// URL: DELETE http://localhost:3000/api/products/:id
// Ejemplo: DELETE http://localhost:3000/api/products/1
router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  const product = productModel.getById(id);

  if (!product) {
    return res.status(404).json({ message: "Producto no encontrado" });
  }

  productModel.deleteProduct(id);
  
  res.json({
    message: "Producto eliminado exitosamente",
    data: { id }
  });
});

module.exports = router;
