const Category = require('../models/Category');
const generalResponse = require('../utils/generalResponse');

const getCategories = async (req, res, next) => {
  try {
    const categories = await Category.find({}).sort({ name: 1 }).lean();
    generalResponse(res, categories, 'Categories fetched successfully', 'success', 200);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCategories
};
