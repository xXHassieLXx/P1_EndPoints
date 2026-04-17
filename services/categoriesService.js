const categoryModel = require("../models/categories");
const faker = require("faker");

const generate = () => {
  const limit = 100;

  for (let index = 0; index < limit; index++) {
    categoryModel.create({
      categoryName: faker.commerce.department(),
      description: faker.commerce.productDescription(),
      active: faker.datatype.boolean(),
    });
  }
};

const ensureSeeded = () => {
  if (categoryModel.getAll().length === 0) {
    generate();
  }
};

const normalizeBoolean = (value) => {
  if (typeof value === "boolean") return value;
  if (typeof value === "string") {
    const normalized = value.trim().toLowerCase();
    if (normalized === "true") return true;
    if (normalized === "false") return false;
  }
  return undefined;
};

const normalizeBody = (body) => {
  if (body && typeof body === "object") return body;
  if (typeof body === "string") {
    try {
      const parsed = JSON.parse(body);
      if (parsed && typeof parsed === "object") return parsed;
    } catch (error) {
      return {};
    }
  }
  return {};
};

const getAll = () => {
  ensureSeeded();
  return categoryModel.getAll();
};

const getById = (id) => {
  ensureSeeded();
  return categoryModel.getById(Number(id));
};

const create = (payload) => {
  ensureSeeded();
  const body = normalizeBody(payload);
  const { categoryName, description, active } = body;
  const normalizedActive = normalizeBoolean(active);

  const missingFields = [];
  if (!categoryName) missingFields.push("categoryName");
  if (!description) missingFields.push("description");
  if (normalizedActive === undefined) missingFields.push("active");

  if (missingFields.length > 0) {
    return {
      ok: false,
      errorCode: "VALIDATION_ERROR",
      missingFields,
      requiredFields: {
        categoryName: "string",
        description: "string",
        active: "boolean o string ('true'/'false')",
      },
      receivedBody: body,
    };
  }

  const category = categoryModel.create({
    categoryName,
    description,
    active: normalizedActive,
  });

  return { ok: true, data: category };
};

const update = (id, payload) => {
  ensureSeeded();
  const existing = getById(id);
  if (!existing) {
    return { ok: false, errorCode: "NOT_FOUND" };
  }

  const body = normalizeBody(payload);
  const { categoryName, description, active } = body;
  const normalizedActive = normalizeBoolean(active);

  const updated = categoryModel.update(Number(id), {
    ...(categoryName && { categoryName }),
    ...(description && { description }),
    ...(normalizedActive !== undefined && { active: normalizedActive }),
  });

  return { ok: true, data: updated };
};

const remove = (id) => {
  ensureSeeded();
  const existing = getById(id);
  if (!existing) {
    return { ok: false, errorCode: "NOT_FOUND" };
  }

  categoryModel.deleteCategory(Number(id));
  return { ok: true, data: { id: Number(id) } };
};

module.exports = { getAll, getById, create, update, remove };
