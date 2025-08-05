const express = require("express");
const router = express.Router();
const Order = require("../models/Order");

// Create new order
router.post("/", async (req, res) => {
  const { userId, products, totalAmount } = req.body;

  const order = new Order({
    userId,
    products,
    totalAmount,
    paymentStatus: "pending"
  });

  await order.save();
  res.status(201).json(order);
});

// Get user orders
router.get("/user/:userId", async (req, res) => {
  const orders = await Order.find({ userId: req.params.userId });
  res.json(orders);
});

module.exports = router;
