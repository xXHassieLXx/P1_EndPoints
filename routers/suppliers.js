const { Router } = require("express");
const supplierModel = require("../models/suppliers");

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
// 1) GET - OBTENER TODOS LOS PROVEEDORES
// Probar: GET http://localhost:3000/api/suppliers
// ============================================
router.get("/", (req, res) => {
  const suppliers = supplierModel.getAll();
  res.json(suppliers);
});

// ============================================
// 2) GET - OBTENER PROVEEDOR POR ID
// Probar: GET http://localhost:3000/api/suppliers/1
// ============================================
router.get("/:id", (req, res) => {
  const supplier = supplierModel.getById(Number(req.params.id));
  if (!supplier) return res.status(404).json({ message: "Proveedor no encontrado" });
  res.json(supplier);
});

// ============================================
// 3) POST - CREAR PROVEEDOR
// Probar: POST http://localhost:3000/api/suppliers
// Body JSON:
// {
//   "supplierName": "ElectroMayoristas",
//   "contactName": "Luis Romero",
//   "phone": "5551122334",
//   "email": "luis@electromayoristas.com",
//   "address": "Av. Central 123, CDMX",
//   "active": true
// }
// ============================================
router.post("/", (req, res) => {
  const { supplierName, contactName, phone, email, address, active } = req.body || {};
  const normalizedActive = normalizeBoolean(active);

  const missingFields = [];
  if (!supplierName) missingFields.push("supplierName");
  if (!contactName) missingFields.push("contactName");
  if (!phone) missingFields.push("phone");
  if (!email) missingFields.push("email");
  if (!address) missingFields.push("address");
  if (normalizedActive === undefined) missingFields.push("active");

  if (missingFields.length > 0) {
    return res.status(400).json({
      message: `Campos faltantes o inválidos: ${missingFields.join(", ")}`,
      requiredFields: {
        supplierName: "string",
        contactName: "string",
        phone: "string",
        email: "string",
        address: "string",
        active: "boolean o string ('true'/'false')",
      },
    });
  }

  const newSupplier = supplierModel.create({
    supplierName,
    contactName,
    phone,
    email,
    address,
    active: normalizedActive,
  });

  res.status(201).json({
    message: "Proveedor creado exitosamente",
    data: newSupplier,
  });
});

// ============================================
// 4) PATCH - ACTUALIZAR PROVEEDOR
// Probar: PATCH http://localhost:3000/api/suppliers/1
// Body JSON:
// {
//   "phone": "5550000000",
//   "active": false
// }
// ============================================
router.patch("/:id", (req, res) => {
  const id = Number(req.params.id);
  const supplier = supplierModel.getById(id);

  if (!supplier) {
    return res.status(404).json({ message: "Proveedor no encontrado" });
  }

  const { supplierName, contactName, phone, email, address, active } = req.body || {};
  const normalizedActive = normalizeBoolean(active);

  const updatedSupplier = supplierModel.update(id, {
    ...(supplierName && { supplierName }),
    ...(contactName && { contactName }),
    ...(phone && { phone }),
    ...(email && { email }),
    ...(address && { address }),
    ...(normalizedActive !== undefined && { active: normalizedActive }),
  });

  res.json({
    message: "Proveedor actualizado exitosamente",
    data: updatedSupplier,
  });
});

// ============================================
// 5) DELETE - ELIMINAR PROVEEDOR
// Probar: DELETE http://localhost:3000/api/suppliers/1
// ============================================
router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  const supplier = supplierModel.getById(id);

  if (!supplier) {
    return res.status(404).json({ message: "Proveedor no encontrado" });
  }

  supplierModel.deleteSupplier(id);

  res.json({
    message: "Proveedor eliminado exitosamente",
    data: { id },
  });
});

module.exports = router;
