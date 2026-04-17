const supplierModel = require("../models/suppliers");
const faker = require("faker");

const generate = () => {
  const limit = 100;

  for (let index = 0; index < limit; index++) {
    supplierModel.create({
      supplierName: faker.company.companyName(),
      contactName: faker.name.findName(),
      phone: faker.phone.phoneNumber(),
      email: faker.internet.email(),
      address: faker.address.streetAddress(),
      active: faker.datatype.boolean(),
    });
  }
};

const ensureSeeded = () => {
  if (supplierModel.getAll().length === 0) {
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
  return supplierModel.getAll();
};

const getById = (id) => {
  ensureSeeded();
  return supplierModel.getById(Number(id));
};

const create = (payload) => {
  ensureSeeded();
  const { supplierName, contactName, phone, email, address, active } = payload || {};
  const normalizedActive = normalizeBoolean(active);
  const missingFields = [];
  if (!supplierName) missingFields.push("supplierName");
  if (!contactName) missingFields.push("contactName");
  if (!phone) missingFields.push("phone");
  if (!email) missingFields.push("email");
  if (!address) missingFields.push("address");
  if (normalizedActive === undefined) missingFields.push("active");
  if (missingFields.length > 0) {
    return {
      ok: false,
      errorCode: "VALIDATION_ERROR",
      missingFields,
      requiredFields: {
        supplierName: "string",
        contactName: "string",
        phone: "string",
        email: "string",
        address: "string",
        active: "boolean o string ('true'/'false')",
      },
    };
  }
  const supplier = supplierModel.create({
    supplierName,
    contactName,
    phone,
    email,
    address,
    active: normalizedActive,
  });
  return { ok: true, data: supplier };
};

const update = (id, payload) => {
  ensureSeeded();
  const existing = getById(id);
  if (!existing) {
    return { ok: false, errorCode: "NOT_FOUND" };
  }

  const { supplierName, contactName, phone, email, address, active } = payload || {};
  const normalizedActive = normalizeBoolean(active);

  const updated = supplierModel.update(Number(id), {
    ...(supplierName && { supplierName }),
    ...(contactName && { contactName }),
    ...(phone && { phone }),
    ...(email && { email }),
    ...(address && { address }),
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

  supplierModel.deleteSupplier(Number(id));
  return { ok: true, data: { id: Number(id) } };
};

module.exports = { getAll, getById, create, update, remove };
