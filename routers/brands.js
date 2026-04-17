const { Router } = require("express");
const brandModel = require("../models/brands");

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

// ============================================
// 1) GET - OBTENER TODAS LAS MARCAS
// Probar: GET http://localhost:3000/api/brands
// ============================================
router.get("/", (req, res) => {
  const brands = brandModel.getAll();
  res.json(brands);
});

// ============================================
// 2) GET - OBTENER MARCA POR ID
// Probar: GET http://localhost:3000/api/brands/1
// ============================================
router.get("/:id", (req, res) => {
  const brand = brandModel.getById(Number(req.params.id));
  if (!brand) return res.status(404).json({ message: "Marca no encontrada" });
  res.json(brand);
});

// ============================================
// 3) POST - CREAR MARCA
// Probar: POST http://localhost:3000/api/brands
// Body JSON:
/* 
    {
    "brandName": "Adidas",
    "description": "Ropa y calzado",
    "active": true
    } 
   */
// ============================================
router.post("/", (req, res) => {
  const { brandName, description, active } = req.body || {};
  const normalizedActive = normalizeBoolean(active);

  const missingFields = [];
  if (!brandName) missingFields.push("brandName");
  if (!description) missingFields.push("description");
  if (normalizedActive === undefined) missingFields.push("active");

  if (missingFields.length > 0) {
    return res.status(400).json({
      message: `Campos faltantes o inválidos: ${missingFields.join(", ")}`,
      requiredFields: {
        brandName: "string",
        description: "string",
        active: "boolean o string ('true'/'false')",
      },
    });
  }

  const newBrand = brandModel.create({
    brandName,
    description,
    active: normalizedActive,
  });

  res.status(201).json({
    message: "Marca creada exitosamente",
    data: newBrand,
  });
});

// ============================================
// 4) PATCH - ACTUALIZAR MARCA
// Probar: PATCH http://localhost:3000/api/brands/1
// Body JSON:
/*
  {
    "description": "Tecnología global",
    "active": false
  }
*/
// ============================================
router.patch("/:id", (req, res) => {
  const id = Number(req.params.id);
  const brand = brandModel.getById(id);

  if (!brand) {
    return res.status(404).json({ message: "Marca no encontrada" });
  }

  const { brandName, description, active } = req.body || {};
  const normalizedActive = normalizeBoolean(active);

  const updatedBrand = brandModel.update(id, {
    ...(brandName && { brandName }),
    ...(description && { description }),
    ...(normalizedActive !== undefined && { active: normalizedActive }),
  });

  res.json({
    message: "Marca actualizada exitosamente",
    data: updatedBrand,
  });
});

// ============================================
// 5) DELETE - ELIMINAR MARCA
// Probar: DELETE http://localhost:3000/api/brands/1
// ============================================
router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  const brand = brandModel.getById(id);

  if (!brand) {
    return res.status(404).json({ message: "Marca no encontrada" });
  }

  brandModel.deleteBrand(id);

  res.json({
    message: "Marca eliminada exitosamente",
    data: { id },
  });
});

module.exports = router;
