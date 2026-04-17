const { Router } = require("express");
const userModel = require("../models/users");

const router = Router();

// ============================================
// 1) GET - OBTENER TODOS LOS USUARIOS
// Probar: GET http://localhost:3000/api/users
// ============================================
router.get("/", (req, res) => {
  const users = userModel.getAll();
  res.json(users);
});

// ============================================
// 2) GET - OBTENER USUARIO POR ID
// Probar: GET http://localhost:3000/api/users/1
// ============================================
router.get("/:id", (req, res) => {
  const user = userModel.getById(Number(req.params.id));
  if (!user) return res.status(404).json({ message: "Usuario no encontrado" });
  res.json(user);
});

// ============================================
// 3) POST - CREAR USUARIO
// Probar: POST http://localhost:3000/api/users
// Body JSON:
// {
//   "name": "Laura Martínez",
//   "username": "lauram",
//   "password": "pass123"
// }
// ============================================
router.post("/", (req, res) => {
  const { name, username, password } = req.body || {};

  const missingFields = [];
  if (!name) missingFields.push("name");
  if (!username) missingFields.push("username");
  if (!password) missingFields.push("password");

  if (missingFields.length > 0) {
    return res.status(400).json({
      message: `Campos faltantes o inválidos: ${missingFields.join(", ")}`,
      requiredFields: {
        name: "string",
        username: "string",
        password: "string",
      },
    });
  }

  const newUser = userModel.create({ name, username, password });

  res.status(201).json({
    message: "Usuario creado exitosamente",
    data: newUser,
  });
});

// ============================================
// 4) PATCH - ACTUALIZAR USUARIO
// Probar: PATCH http://localhost:3000/api/users/1
// Body JSON:
// {
//   "name": "Juan Pérez Actualizado"
// }
// ============================================
router.patch("/:id", (req, res) => {
  const id = Number(req.params.id);
  const user = userModel.getById(id);

  if (!user) {
    return res.status(404).json({ message: "Usuario no encontrado" });
  }

  const { name, username, password } = req.body || {};

  const updatedUser = userModel.update(id, {
    ...(name && { name }),
    ...(username && { username }),
    ...(password && { password }),
  });

  res.json({
    message: "Usuario actualizado exitosamente",
    data: updatedUser,
  });
});

// ============================================
// 5) DELETE - ELIMINAR USUARIO
// Probar: DELETE http://localhost:3000/api/users/1
// ============================================
router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  const user = userModel.getById(id);

  if (!user) {
    return res.status(404).json({ message: "Usuario no encontrado" });
  }

  userModel.deleteUser(id);

  res.json({
    message: "Usuario eliminado exitosamente",
    data: { id },
  });
});

module.exports = router;
