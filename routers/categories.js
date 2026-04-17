const { Router } = require("express");
const categoryModel = require("../models/categories");

const router = Router();

const normalizeBoolean = (value) => {
  if (typeof value === "boolean") return value;
  if (typeof value === "string") {
    const normalized = value.trim().toLowerCase();
    if (normalized === "true") return true;
    if (normalized === "false") return false;
  }
  return undefined;
};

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

// ============================================
// GET - OBTENER CATEGORIAS
// ============================================

// Obtener todas las categorías
// URL: GET http://localhost:3000/api/categories
router.get("/", (req, res) => {
  const categories = categoryModel.getAll();
  res.json(categories);
});

// Obtener categoría por id
// URL: GET http://localhost:3000/api/categories/:id
// Ejemplo: GET http://localhost:3000/api/categories/1 (Electrónica)
// Ejemplo: GET http://localhost:3000/api/categories/2 (Ropa)
router.get("/:id", (req, res) => {
  const category = categoryModel.getById(Number(req.params.id));
  if (!category) return res.status(404).json({ message: "Categoría no encontrada" });
  res.json(category);
});

// ============================================
// POST - CREAR NUEVA CATEGORIA
// ============================================

// Crear una nueva categoría
// URL: POST http://localhost:3000/api/categories
// Body ejemplo (JSON):
/*
{
  "categoryName": "Hogar",
  "description": "Productos para el hogar",
  "active": true
}
*/
router.post("/", (req, res) => {
  const body = normalizeBody(req);
  const { categoryName, description, active } = body;
  const normalizedActive = normalizeBoolean(active);

  const missingFields = [];
  if (!categoryName) missingFields.push("categoryName");
  if (!description) missingFields.push("description");
  if (normalizedActive === undefined) missingFields.push("active");

  if (missingFields.length > 0) {
    return res.status(400).json({
      message: `Campos faltantes o inválidos: ${missingFields.join(", ")}`,
      requiredFields: {
        categoryName: "string (ej: 'Hogar')",
        description: "string",
        active: "boolean o string ('true'/'false')",
      },
      hint: "En Postman usa Body > raw > JSON y header Content-Type: application/json. Si mandas text/plain, el contenido debe ser JSON válido.",
      contentTypeReceived: req.headers["content-type"] || "sin content-type",
      receivedBody: body,
    });
  }

  const newCategory = categoryModel.create({
    categoryName,
    description,
    active: normalizedActive,
  });

  res.status(201).json({
    message: "Categoría creada exitosamente",
    data: newCategory,
  });
});

// ============================================
// PATCH - ACTUALIZAR CATEGORIA
// ============================================

// Actualizar una categoría por su ID
// URL: PATCH http://localhost:3000/api/categories/:id
// Ejemplo: PATCH http://localhost:3000/api/categories/1
// Body ejemplo (JSON) - solo envía los campos que deseas actualizar:
/*
{
  "categoryName": "Electrónica Premium",
  "active": false
}
*/
router.patch("/:id", (req, res) => {
  const id = Number(req.params.id);
  const category = categoryModel.getById(id);

  if (!category) {
    return res.status(404).json({ message: "Categoría no encontrada" });
  }

  const body = normalizeBody(req);
  const { categoryName, description, active } = body;
  const normalizedActive = normalizeBoolean(active);

  const updatedCategory = categoryModel.update(id, {
    ...(categoryName && { categoryName }),
    ...(description && { description }),
    ...(normalizedActive !== undefined && { active: normalizedActive }),
  });

  res.json({
    message: "Categoría actualizada exitosamente",
    data: updatedCategory,
  });
});

// ============================================
// DELETE - ELIMINAR CATEGORIA
// ============================================

// Eliminar una categoría por su ID
// URL: DELETE http://localhost:3000/api/categories/:id
// Ejemplo: DELETE http://localhost:3000/api/categories/1
router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  const category = categoryModel.getById(id);

  if (!category) {
    return res.status(404).json({ message: "Categoría no encontrada" });
  }

  categoryModel.deleteCategory(id);

  res.json({
    message: "Categoría eliminada exitosamente",
    data: { id },
  });
});

module.exports = router;
