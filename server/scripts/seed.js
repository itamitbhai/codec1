const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("../models/Product");

dotenv.config();

mongoose.connect(process.env.MONGO_URI).then(async () => {
  await Product.deleteMany();
  await Product.insertMany([
    {
      name: "Nike Running Shoes",
      price: 4999,
      image: "https://via.placeholder.com/300",
      brand: "Nike",
      category: "Shoes",
      description: "High-quality sports shoes",
      countInStock: 10,
    },
    {
      name: "iPhone 13",
      price: 69999,
      image: "https://via.placeholder.com/300",
      brand: "Apple",
      category: "Electronics",
      description: "Apple smartphone with A15 chip",
      countInStock: 5,
    },
  ]);
  console.log("Sample products added");
  process.exit();
});
