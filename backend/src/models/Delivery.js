const mongoose = require('mongoose');

const deliverySchema = new mongoose.Schema({
  order: { type: mongoose.Schema.Types.ObjectId, ref: 'Order', required: true },
  courier: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // optional assigned courier
  pickupAddress: { type: String, required: true },
  dropoffAddress: { type: String, required: true },
  estimatedAt: { type: Date },
  status: {
    type: String,
    enum: ['pending', 'assigned', 'picked_up', 'in_transit', 'delivered', 'failed'],
    default: 'pending'
  },
  trackingId: { type: String },
  meta: { type: Object },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Delivery', deliverySchema);
