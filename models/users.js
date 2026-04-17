const users = [];

const getAll = () => users;

const getById = (id) => users.find((u) => u.id === id);

const create = (userData) => {
  const newUser = {
    id: Math.max(...users.map((u) => u.id), 0) + 1,
    ...userData,
  };
  users.push(newUser);
  return newUser;
};

const update = (id, userData) => {
  const user = users.find((u) => u.id === id);
  if (user) {
    Object.assign(user, userData);
  }
  return user;
};

const deleteUser = (id) => {
  const index = users.findIndex((u) => u.id === id);
  if (index !== -1) {
    users.splice(index, 1);
    return true;
  }
  return false;
};

module.exports = { getAll, getById, create, update, deleteUser };
