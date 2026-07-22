require('dotenv').config({ path: require('path').resolve(__dirname, '../../.env') });
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Category = require('../models/Category');

const categories = [
  'Electronics',
  'Fashion',
  'Sports',
  'Books',
  'Furniture',
  'Home',
  'Gaming'
];

const seedCategories = async () => {
  try {
    await connectDB();
    console.log('Seeding categories...');
    
    for (const catName of categories) {
      const exists = await Category.findOne({ name: catName });
      if (!exists) {
        await Category.create({ name: catName });
        console.log(`Added category: ${catName}`);
      } else {
        console.log(`Category already exists: ${catName}`);
      }
    }
    
    console.log('Seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error(`Error seeding categories: ${error.message}`);
    process.exit(1);
  }
};

seedCategories();
