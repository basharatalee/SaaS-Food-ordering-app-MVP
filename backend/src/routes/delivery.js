const express = require('express');
const deliveryController = require('../controllers/deliveryController');
const auth = require('../middleware/auth');

const router = express.Router();

/**
 * GET /api/delivery
 * List deliveries (based on role)
 */
router.get('/', auth(), deliveryController.listDeliveries);

/**
 * PATCH /api/delivery/:id/status
 * Update status (courier or admin)
 */
router.patch('/:id/status', auth(['courier', 'admin']), deliveryController.updateStatus);

module.exports = router;
