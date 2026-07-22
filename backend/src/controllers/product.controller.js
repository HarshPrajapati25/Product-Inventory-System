const { z } = require('zod');
const productService = require('../services/product.service');
const generalResponse = require('../utils/generalResponse');

// Schemas for incoming request data validation
const createProductSchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(100, 'Name must be 100 characters or less'),
  description: z.string().trim().max(500, 'Description must be 500 characters or less').optional().default(''),
  quantity: z.number({ required_error: 'Quantity is required', invalid_type_error: 'Quantity must be a number' }).int('Quantity must be an integer').nonnegative('Quantity must be 0 or more'),
  categories: z.array(z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid category ID')).min(1, 'Select at least one category')
});

const getProductsSchema = z.object({
  page: z.string().optional(),
  limit: z.string().optional(),
  search: z.string().optional(),
  categories: z.string().optional()
});

const deleteProductSchema = z.object({
  id: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid product ID')
});

const createProduct = async (req, res, next) => {
  try {
    const product = await productService.createProduct(req.body);
    generalResponse(res, product, 'Product created successfully', 'success', 201);
  } catch (error) {
    next(error);
  }
};

const getProducts = async (req, res, next) => {
  try {
    const result = await productService.getProducts(req.query);
    generalResponse(
      res,
      result.products,
      'Products retrieved successfully',
      'success',
      200,
      {
        total: result.total,
        page: result.page,
        pages: result.pages
      }
    );
  } catch (error) {
    next(error);
  }
};

const deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    await productService.deleteProduct(id);
    generalResponse(res, null, 'Product deleted successfully', 'success', 200);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createProduct,
  getProducts,
  deleteProduct,
  schemas: {
    createProductSchema,
    getProductsSchema,
    deleteProductSchema
  }
};
