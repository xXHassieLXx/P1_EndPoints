const categories = [];

const getAll = () => categories;

const getById = (id) => categories.find((c) => c.id === id);

const create = (categoryData) => {
  const newCategory = {
    id: Math.max(...categories.map((c) => c.id), 0) + 1,
    ...categoryData,
  };
  categories.push(newCategory);
  return newCategory;
};

const update = (id, categoryData) => {
  const category = categories.find((c) => c.id === id);
  if (category) {
    Object.assign(category, categoryData);
  }
  return category;
};

const deleteCategory = (id) => {
  const index = categories.findIndex((c) => c.id === id);
  if (index !== -1) {
    categories.splice(index, 1);
    return true;
  }
  return false;
};

module.exports = { getAll, getById, create, update, deleteCategory };
