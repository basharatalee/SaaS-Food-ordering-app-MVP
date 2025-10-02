const express = require('express');
const paymentController = require('../controllers/paymentController');
const auth = require('../middleware/auth');
const bodyParser = require('body-parser');

const router = express.Router();

// create payment intent
router.post('/create-intent', auth('customer'), paymentController.createPaymentIntent);

// webhook: stripe needs raw body to verify signature. Use bodyParser.raw for this route.
router.post('/webhook', bodyParser.raw({ type: 'application/json' }), paymentController.handleStripeWebhook);

module.exports = router;
