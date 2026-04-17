const movementModel = require("../models/inventoryMovements");
const productService = require("./productsService");
const faker = require("faker");

const generate = () => {
  const products = productService.getAll();
  const movementTypes = ["IN", "OUT"];
  const limit = 100;

  for (let index = 0; index < limit; index++) {
    const randomProduct = products[Math.floor(Math.random() * products.length)];

    movementModel.create({
      productId: randomProduct.id,
      movementType: movementTypes[Math.floor(Math.random() * movementTypes.length)],
      quantity: faker.datatype.number({ min: 1, max: 50 }),
      date: faker.date.recent(30).toISOString().split("T")[0],
      description: faker.lorem.sentence(),
    });
  }
};

const ensureSeeded = () => {
  if (movementModel.getAll().length === 0) {
    generate();
  }
};

const normalizeMovementType = (value) => {
  if (typeof value !== "string") return undefined;
  const normalized = value.trim().toUpperCase();
  if (normalized === "IN" || normalized === "OUT") return normalized;
  return undefined;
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

const getAll = () => {
  ensureSeeded();
  return movementModel.getAll();
};

const getById = (id) => {
  ensureSeeded();
  return movementModel.getById(Number(id));
};

const create = (payload) => {
  ensureSeeded();
  const { productId, movementType, quantity, date, description } = payload || {};
  const normalizedProductId = toNumber(productId);
  const normalizedMovementType = normalizeMovementType(movementType);
  const normalizedQuantity = toNumber(quantity);

  const missingFields = [];
  if (normalizedProductId === undefined) missingFields.push("productId");
  if (normalizedMovementType === undefined) missingFields.push("movementType");
  if (normalizedQuantity === undefined) missingFields.push("quantity");
  if (!date) missingFields.push("date");
  if (!description) missingFields.push("description");

  if (missingFields.length > 0) {
    return {
      ok: false,
      errorCode: "VALIDATION_ERROR",
      missingFields,
      requiredFields: {
        productId: "number",
        movementType: "string ('IN' o 'OUT')",
        quantity: "number",
        date: "string fecha (YYYY-MM-DD)",
        description: "string",
      },
    };
  }

  const movement = movementModel.create({
    productId: normalizedProductId,
    movementType: normalizedMovementType,
    quantity: normalizedQuantity,
    date,
    description,
  });

  return { ok: true, data: movement };
};

const update = (id, payload) => {
  ensureSeeded();
  const existing = getById(id);
  if (!existing) {
    return { ok: false, errorCode: "NOT_FOUND" };
  }

  const { productId, movementType, quantity, date, description } = payload || {};
  const normalizedProductId = toNumber(productId);
  const normalizedMovementType = normalizeMovementType(movementType);
  const normalizedQuantity = toNumber(quantity);

  const updated = movementModel.update(Number(id), {
    ...(normalizedProductId !== undefined && { productId: normalizedProductId }),
    ...(normalizedMovementType !== undefined && { movementType: normalizedMovementType }),
    ...(normalizedQuantity !== undefined && { quantity: normalizedQuantity }),
    ...(date && { date }),
    ...(description && { description }),
  });

  return { ok: true, data: updated };
};

const remove = (id) => {
  ensureSeeded();
  const existing = getById(id);
  if (!existing) {
    return { ok: false, errorCode: "NOT_FOUND" };
  }

  movementModel.deleteMovement(Number(id));
  return { ok: true, data: { id: Number(id) } };
};

module.exports = { getAll, getById, create, update, remove };
