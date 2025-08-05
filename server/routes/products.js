const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

// Get all products with optional filters
router.get("/", async (req, res) => {
  const { search, category, price } = req.query;

  let query = {};
  if (search) query.name = { $regex: search, $options: "i" };
  if (category) query.category = category;
  if (price) query.price = { $lte: Number(price) };

  const products = await Product.find(query);
  res.json(products);
});

// Get single product
router.get("/:id", async (req, res) => {
  const product = await Product.findById(req.params.id);
  res.json(product);
});

// Create new product (admin only, simplified)
router.post("/", async (req, res) => {
  const product = new Product(req.body);
  await product.save();
  res.status(201).json(product);
});

module.exports = router;
