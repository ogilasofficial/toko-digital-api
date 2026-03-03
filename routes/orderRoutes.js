const express = require('express');
const router = express.Router();
const {
  createOrder,
  getUserOrders,
  getAllOrders,
  updateOrderStatus
} = require('../controllers/orderController');

const { protect, admin } = require('../middleware/authMiddleware');

// Routes user
router.post('/', protect, createOrder);
router.get('/my-orders', protect, getUserOrders);

// Routes admin
router.get('/', protect, admin, getAllOrders);
router.put('/:id', protect, admin, updateOrderStatus);

module.exports = router;