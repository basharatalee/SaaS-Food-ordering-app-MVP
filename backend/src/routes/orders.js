const express = require('express');
const orderController = require('../controllers/orderController');
const auth = require('../middleware/auth');

const router = express.Router();

/**
 * POST /api/orders
 * Create order (customer)
 */
router.post('/', auth('customer'), orderController.createOrder);

/**
 * GET /api/orders/:id
 */
router.get('/:id', auth(), orderController.getOrder);

/**
 * POST /api/orders/:id/assign
 * Assign courier (admin)
 */
router.post('/:id/assign', auth('admin'), orderController.assignCourier);

module.exports = router;
