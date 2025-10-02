const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  order: { type: mongoose.Schema.Types.ObjectId, ref: 'Order', required: true },
  provider: { type: String, enum: ['stripe', 'razorpay', 'cash_on_delivery'], default: 'stripe' },
  providerPaymentId: { type: String },
  amount: { type: Number, required: true },
  currency: { type: String, default: 'usd' },
  status: { type: String, enum: ['created', 'succeeded', 'failed', 'refunded'], default: 'created' },
  method: { type: String }, // e.g., card, wallet
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Payment', paymentSchema);
