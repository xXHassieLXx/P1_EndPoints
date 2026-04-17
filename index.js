const express = require("express");

const usersRouter = require("./routers/users");
const categoriesRouter = require("./routers/categories");
const brandsRouter = require("./routers/brands");
const productsRouter = require("./routers/products");
const suppliersRouter = require("./routers/suppliers");
const inventoryMovementsRouter = require("./routers/inventoryMovements");
const usersService = require("./services/usersService");
const categoriesService = require("./services/categoriesService");
const brandsService = require("./services/brandsService");
const productsService = require("./services/productsService");
const suppliersService = require("./services/suppliersService");
const inventoryMovementsService = require("./services/inventoryMovementsService");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Inicializa datos de ejemplo desde la capa de servicios.
usersService.getAll();
categoriesService.getAll();
brandsService.getAll();
productsService.getAll();
suppliersService.getAll();
inventoryMovementsService.getAll();

// Montar routers modulados
app.use("/api/users", usersRouter);
app.use("/api/categories", categoriesRouter);
app.use("/api/brands", brandsRouter);
app.use("/api/products", productsRouter);
app.use("/api/suppliers", suppliersRouter);
app.use("/api/inventory-movements", inventoryMovementsRouter);

// Manejo de JSON malformado para devolver errores legibles en formato JSON.
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      message: "JSON invalido en el body. Revisa comas, llaves y comillas.",
      detail: err.message,
    });
  }

  return next(err);
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
