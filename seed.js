const mongoose = require('mongoose');
require('dotenv').config();
const Product = require('./models/Product');

const products = [
  { name: 'Fresh Nashik Red Onions', price: 45, weight: '1kg', category: 'Fresh Vegetables', badge: 'Fresh' },
  { name: 'Amul Taaza Toned Milk', price: 28, weight: '500ml', category: 'Dairy & Bread', badge: 'Bestseller' },
  { name: 'Organic Tomatoes', price: 60, weight: '500g', category: 'Fresh Vegetables', badge: 'Organic' },
  { name: 'Saffola Gold Oil', price: 195, weight: '1L', category: 'Household' }
];

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log('Products added!');
    mongoose.disconnect();
  })
  .catch(err => console.log(err));
  