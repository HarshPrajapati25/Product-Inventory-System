const express = require('express');
const router = express.Router();
const productController = require('../controllers/product.controller');
const validate = require('../middlewares/validate');

router.post(
  '/',
  validate(productController.schemas.createProductSchema, 'body'),
  productController.createProduct
);

router.get(
  '/',
  validate(productController.schemas.getProductsSchema, 'query'),
  productController.getProducts
);

router.delete(
  '/:id',
  validate(productController.schemas.deleteProductSchema, 'params'),
  productController.deleteProduct
);

module.exports = router;
