const Order = require('../models/Order');

// Create order
const createOrder = async (req, res) => {
  const { items, totalPrice } = req.body;
  try {
    const order = await Order.create({
      user: req.user.id,
      items,
      totalPrice,
    });
    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get my orders
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id })
      .populate('items.product', 'name price image');
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { createOrder, getMyOrders };