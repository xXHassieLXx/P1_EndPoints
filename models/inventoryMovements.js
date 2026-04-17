const inventoryMovements = [];

const getAll = () => inventoryMovements;

const getById = (id) => inventoryMovements.find((m) => m.id === id);

const getByProductId = (productId) => inventoryMovements.filter((m) => m.productId === productId);

const create = (movementData) => {
  const newMovement = {
    id: Math.max(...inventoryMovements.map((m) => m.id), 0) + 1,
    ...movementData,
  };
  inventoryMovements.push(newMovement);
  return newMovement;
};

const update = (id, movementData) => {
  const movement = inventoryMovements.find((m) => m.id === id);
  if (movement) {
    Object.assign(movement, movementData);
  }
  return movement;
};

const deleteMovement = (id) => {
  const index = inventoryMovements.findIndex((m) => m.id === id);
  if (index !== -1) {
    inventoryMovements.splice(index, 1);
    return true;
  }
  return false;
};

module.exports = { getAll, getById, getByProductId, create, update, deleteMovement };
