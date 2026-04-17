const userModel = require("../models/users");
const faker = require("faker");

const generate = () => {
  const limit = 100;

  for (let index = 0; index < limit; index++) {
    userModel.create({
      name: faker.name.findName(),
      username: faker.internet.userName(),
      password: faker.internet.password(),
    });
  }
};

const ensureSeeded = () => {
  if (userModel.getAll().length === 0) {
    generate();
  }
};

const getAll = () => {
  ensureSeeded();
  return userModel.getAll();
};

const getById = (id) => {
  ensureSeeded();
  return userModel.getById(Number(id));
};

const create = (payload) => {
  ensureSeeded();
  const { name, username, password } = payload || {};

  const missingFields = [];
  if (!name) missingFields.push("name");
  if (!username) missingFields.push("username");
  if (!password) missingFields.push("password");

  if (missingFields.length > 0) {
    return {
      ok: false,
      errorCode: "VALIDATION_ERROR",
      missingFields,
      requiredFields: {
        name: "string",
        username: "string",
        password: "string",
      },
    };
  }

  const user = userModel.create({ name, username, password });
  return { ok: true, data: user };
};

const update = (id, payload) => {
  ensureSeeded();
  const existing = getById(id);
  if (!existing) {
    return { ok: false, errorCode: "NOT_FOUND" };
  }

  const { name, username, password } = payload || {};
  const updated = userModel.update(Number(id), {
    ...(name && { name }),
    ...(username && { username }),
    ...(password && { password }),
  });

  return { ok: true, data: updated };
};

const remove = (id) => {
  ensureSeeded();
  const existing = getById(id);
  if (!existing) {
    return { ok: false, errorCode: "NOT_FOUND" };
  }

  userModel.deleteUser(Number(id));
  return { ok: true, data: { id: Number(id) } };
};

module.exports = { getAll, getById, create, update, remove };
