const productModel = require("../models/products");
const categoryService = require("./categoriesService");
const brandService = require("./brandsService");
const faker = require("faker");

const generate = () => {
  const categories = categoryService.getAll();
  const brands = brandService.getAll();
  const limit = 100;

  for (let index = 0; index < limit; index++) {
    const randomCategory = categories[Math.floor(Math.random() * categories.length)];
    const randomBrand = brands[Math.floor(Math.random() * brands.length)];

    productModel.create({
      image: faker.image.imageUrl(),
      productName: faker.commerce.productName(),
      description: faker.commerce.productDescription(),
      price: parseInt(faker.commerce.price(), 10),
      stock: faker.datatype.number({ min: 1, max: 200 }),
      categoryId: randomCategory.id,
      brandId: randomBrand.id,
    });
  }
};

const ensureSeeded = () => {
  if (productModel.getAll().length === 0) {
    generate();
  }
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

const toNumber = (value) => {
  if (typeof value === "number") return Number.isFinite(value) ? value : undefined;
  if (typeof value === "string") {
    const trimmed = value.trim();
    if (trimmed === "") return undefined;
    const parsed = Number(trimmed);
    return Number.isFinite(parsed) ? parsed : undefined;
  }
  return undefined;
};

const getAll = () => {
  ensureSeeded();
  return productModel.getAll();
};

const getById = (id) => {
  ensureSeeded();
  return productModel.getById(Number(id));
};

const create = (payload) => {
  ensureSeeded();
  const body = normalizeBody(payload);
  const { image, productName, description, price, stock, categoryId, brandId } = body;
  const normalizedPrice = toNumber(price);
  const normalizedStock = toNumber(stock);
  const normalizedCategoryId = toNumber(categoryId);
  const normalizedBrandId = toNumber(brandId);

  const missingFields = [];
  if (!image) missingFields.push("image");
  if (!productName) missingFields.push("productName");
  if (!description) missingFields.push("description");
  if (normalizedPrice === undefined) missingFields.push("price");
  if (normalizedStock === undefined) missingFields.push("stock");
  if (normalizedCategoryId === undefined) missingFields.push("categoryId");
  if (normalizedBrandId === undefined) missingFields.push("brandId");

  if (missingFields.length > 0) {
    return {
      ok: false,
      errorCode: "VALIDATION_ERROR",
      missingFields,
      requiredFields: {
        image: "string",
        productName: "string",
        description: "string",
        price: "number",
        stock: "number",
        categoryId: "number",
        brandId: "number",
      },
      receivedBody: body,
    };
  }

  const product = productModel.create({
    image,
    productName,
    description,
    price: normalizedPrice,
    stock: normalizedStock,
    categoryId: normalizedCategoryId,
    brandId: normalizedBrandId,
  });

  return { ok: true, data: product };
};

const update = (id, payload) => {
  ensureSeeded();
  const existing = getById(id);
  if (!existing) {
    return { ok: false, errorCode: "NOT_FOUND" };
  }

  const body = normalizeBody(payload);
  const { image, productName, description, price, stock, categoryId, brandId } = body;
  const normalizedPrice = toNumber(price);
  const normalizedStock = toNumber(stock);
  const normalizedCategoryId = toNumber(categoryId);
  const normalizedBrandId = toNumber(brandId);

  const updated = productModel.update(Number(id), {
    ...(image && { image }),
    ...(productName && { productName }),
    ...(description && { description }),
    ...(normalizedPrice !== undefined && { price: normalizedPrice }),
    ...(normalizedStock !== undefined && { stock: normalizedStock }),
    ...(normalizedCategoryId !== undefined && { categoryId: normalizedCategoryId }),
    ...(normalizedBrandId !== undefined && { brandId: normalizedBrandId }),
  });

  return { ok: true, data: updated };
};

const remove = (id) => {
  ensureSeeded();
  const existing = getById(id);
  if (!existing) {
    return { ok: false, errorCode: "NOT_FOUND" };
  }

  productModel.deleteProduct(Number(id));
  return { ok: true, data: { id: Number(id) } };
};

module.exports = { getAll, getById, create, update, remove, ensureSeeded };
