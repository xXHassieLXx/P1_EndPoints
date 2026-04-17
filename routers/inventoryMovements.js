const { Router } = require("express");
const movementsService = require("../services/inventoryMovementsService");

const router = Router();

// ============================================
// 1) GET - OBTENER TODOS LOS MOVIMIENTOS
// Probar: GET http://localhost:3000/api/inventory-movements
// ============================================
router.get("/", (req, res) => {
  const movements = movementsService.getAll();
  res.json(movements);
});

// ============================================
// 2) GET - OBTENER MOVIMIENTO POR ID
// Probar: GET http://localhost:3000/api/inventory-movements/1
// ============================================
router.get("/:id", (req, res) => {
  const movement = movementsService.getById(Number(req.params.id));
  if (!movement) return res.status(404).json({ message: "Movimiento no encontrado" });
  res.json(movement);
});

// ============================================
// 3) POST - CREAR MOVIMIENTO
// Probar: POST http://localhost:3000/api/inventory-movements
// Body JSON:
// {
//   "productId": 1,
//   "movementType": "IN",
//   "quantity": 12,
//   "date": "2026-03-25",
//   "description": "Reabastecimiento mensual"
// }
// ============================================
router.post("/", (req, res) => {
  const result = movementsService.create(req.body);

  if (!result.ok) {
    return res.status(400).json({
      message: `Campos faltantes o inválidos: ${result.missingFields.join(", ")}`,
      requiredFields: result.requiredFields,
    });
  }

  res.status(201).json({
    message: "Movimiento creado exitosamente",
    data: result.data,
  });
});

// ============================================
// 4) PATCH - ACTUALIZAR MOVIMIENTO
// Probar: PATCH http://localhost:3000/api/inventory-movements/1
// Body JSON:
// {
//   "quantity": 20,
//   "description": "Ajuste por inventario físico"
// }
// ============================================
router.patch("/:id", (req, res) => {
  const id = Number(req.params.id);
  const result = movementsService.update(id, req.body);

  if (!result.ok && result.errorCode === "NOT_FOUND") {
    return res.status(404).json({ message: "Movimiento no encontrado" });
  }

  res.json({
    message: "Movimiento actualizado exitosamente",
    data: result.data,
  });
});

// ============================================
// 5) DELETE - ELIMINAR MOVIMIENTO
// Probar: DELETE http://localhost:3000/api/inventory-movements/1
// ============================================
router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  const result = movementsService.remove(id);

  if (!result.ok && result.errorCode === "NOT_FOUND") {
    return res.status(404).json({ message: "Movimiento no encontrado" });
  }

  res.json({
    message: "Movimiento eliminado exitosamente",
    data: result.data,
  });
});

module.exports = router;
