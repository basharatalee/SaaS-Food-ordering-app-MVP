const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  name: String,
  sku: String,
  qty: Number,
  price: Number
});

const orderSchema = new mongoose.Schema({
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [orderItemSchema],
  subtotal: { type: Number, required: true },
  deliveryFee: { type: Number, default: 0 },
  total: { type: Number, required: true },
  status: {
    type: String,
    enum: ['pending', 'paid', 'processing', 'dispatched', 'in_transit', 'delivered', 'cancelled'],
    default: 'pending'
  },
  delivery: { type: mongoose.Schema.Types.ObjectId, ref: 'Delivery' },
  payment: { type: mongoose.Schema.Types.ObjectId, ref: 'Payment' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Order', orderSchema);
