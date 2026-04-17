const brandModel = require("../models/brands");
const faker = require("faker");

const generate = () => {
  const limit = 100;

  for (let index = 0; index < limit; index++) {
    brandModel.create({
      brandName: faker.company.companyName(),
      description: faker.company.catchPhrase(),
      active: faker.datatype.boolean(),
    });
  }
};

const ensureSeeded = () => {
  if (brandModel.getAll().length === 0) {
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

const getAll = () => {
  ensureSeeded();
  return brandModel.getAll();
};

const getById = (id) => {
  ensureSeeded();
  return brandModel.getById(Number(id));
};

const create = (payload) => {
  ensureSeeded();
  const { brandName, description, active } = payload || {};
  const normalizedActive = normalizeBoolean(active);

  const missingFields = [];
  if (!brandName) missingFields.push("brandName");
  if (!description) missingFields.push("description");
  if (normalizedActive === undefined) missingFields.push("active");

  if (missingFields.length > 0) {
    return {
      ok: false,
      errorCode: "VALIDATION_ERROR",
      missingFields,
      requiredFields: {
        brandName: "string",
        description: "string",
        active: "boolean o string ('true'/'false')",
      },
    };
  }

  const brand = brandModel.create({
    brandName,
    description,
    active: normalizedActive,
  });

  return { ok: true, data: brand };
};

const update = (id, payload) => {
  ensureSeeded();
  const existing = getById(id);
  if (!existing) {
    return { ok: false, errorCode: "NOT_FOUND" };
  }

  const { brandName, description, active } = payload || {};
  const normalizedActive = normalizeBoolean(active);

  const updated = brandModel.update(Number(id), {
    ...(brandName && { brandName }),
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

  brandModel.deleteBrand(Number(id));
  return { ok: true, data: { id: Number(id) } };
};

module.exports = { getAll, getById, create, update, remove };
