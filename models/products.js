const products = [];

const getAll = () => products;

const getById = (id) => products.find((p) => p.id === id);

const getByCategoryId = (categoryId) => products.filter((p) => p.categoryId === categoryId);

const getByBrandId = (brandId) => products.filter((p) => p.brandId === brandId);

const create = (productData) => {
  const newProduct = {
    id: Math.max(...products.map(p => p.id), 0) + 1,
    ...productData
  };
  products.push(newProduct);
  return newProduct;
};

const update = (id, productData) => {
  const product = products.find((p) => p.id === id);
  if (product) {
    Object.assign(product, productData);
  }
  return product;
};

const deleteProduct = (id) => {
  const index = products.findIndex((p) => p.id === id);
  if (index !== -1) {
    products.splice(index, 1);
    return true;
  }
  return false;
};

module.exports = { getAll, getById, getByCategoryId, getByBrandId, create, update, deleteProduct };
