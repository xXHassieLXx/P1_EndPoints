const suppliers = [];

const getAll = () => suppliers;

const getById = (id) => suppliers.find((s) => s.id === id);

const create = (supplierData) => {
  const newSupplier = {
    id: Math.max(...suppliers.map((s) => s.id), 0) + 1,
    ...supplierData,
  };
  suppliers.push(newSupplier);
  return newSupplier;
};

const update = (id, supplierData) => {
  const supplier = suppliers.find((s) => s.id === id);
  if (supplier) {
    Object.assign(supplier, supplierData);
  }
  return supplier;
};

const deleteSupplier = (id) => {
  const index = suppliers.findIndex((s) => s.id === id);
  if (index !== -1) {
    suppliers.splice(index, 1);
    return true;
  }
  return false;
};

module.exports = { getAll, getById, create, update, deleteSupplier };
