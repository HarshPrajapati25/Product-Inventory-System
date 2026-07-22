const Product = require('../models/Product');

/**
 * Create a new product. If a soft-deleted product exists with the same name,
 * purge it first to maintain unique index constraints.
 */
const createProduct = async (productData) => {
  const { name } = productData;
  
  // Check if a non-deleted product with same name exists
  const existing = await Product.findOne({ name, isDeleted: false });
  if (existing) {
    const error = new Error('Product with this name already exists.');
    error.statusCode = 409;
    throw error;
  }

  // Purge soft-deleted duplicate if any, to avoid unique index conflict
  await Product.deleteOne({ name, isDeleted: true });

  const product = new Product(productData);
  await product.save();
  return product;
};

/**
 * Get paginated list of products, with category filtering and text search.
 */
const getProducts = async ({ page = 1, limit = 10, search = '', categories = '' }) => {
  const query = { isDeleted: false };

  if (search && search.trim()) {
    query.name = { $regex: search.trim(), $options: 'i' };
  }

  if (categories) {
    const categoryIds = categories.split(',').filter(Boolean);
    if (categoryIds.length > 0) {
      query.categories = { $in: categoryIds };
    }
  }

  const parsedLimit = Math.max(1, parseInt(limit, 10) || 10);
  const parsedPage = Math.max(1, parseInt(page, 10) || 1);
  const skip = (parsedPage - 1) * parsedLimit;

  // Query with performance optimizations (.lean(), population limits)
  const products = await Product.find(query)
    .populate('categories', 'name')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(parsedLimit)
    .lean();

  const total = await Product.countDocuments(query);

  return {
    products,
    total,
    page: parsedPage,
    pages: Math.ceil(total / parsedLimit) || 1
  };
};

/**
 * Soft delete a product.
 */
const deleteProduct = async (id) => {
  const product = await Product.findOneAndUpdate(
    { _id: id, isDeleted: false },
    { isDeleted: true },
    { new: true }
  );

  if (!product) {
    const error = new Error('Product not found or already deleted.');
    error.statusCode = 404;
    throw error;
  }

  return product;
};

module.exports = {
  createProduct,
  getProducts,
  deleteProduct
};
