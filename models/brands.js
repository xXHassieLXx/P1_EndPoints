const brands = [];

const getAll = () => brands;

const getById = (id) => brands.find((b) => b.id === id);

const create = (brandData) => {
  const newBrand = {
    id: Math.max(...brands.map((b) => b.id), 0) + 1,
    ...brandData,
  };
  brands.push(newBrand);
  return newBrand;
};

const update = (id, brandData) => {
  const brand = brands.find((b) => b.id === id);
  if (brand) {
    Object.assign(brand, brandData);
  }
  return brand;
};

const deleteBrand = (id) => {
  const index = brands.findIndex((b) => b.id === id);
  if (index !== -1) {
    brands.splice(index, 1);
    return true;
  }
  return false;
};

module.exports = { getAll, getById, create, update, deleteBrand };
