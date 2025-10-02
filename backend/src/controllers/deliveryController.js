const Delivery = require('../models/Delivery');
const Order = require('../models/Order');

exports.listDeliveries = async (req, res) => {
  // admin or courier sees all, customer only sees their deliveries
  let query = {};
  if (req.user.role === 'customer') query = { 'order': { $in: await Order.find({ customer: req.user._id }).select('_id') } };
  if (req.user.role === 'courier') query = { courier: req.user._id };

  const deliveries = await Delivery.find(query).populate('order');
  res.json({ deliveries });
};

exports.updateStatus = async (req, res) => {
  const { status } = req.body;
  const delivery = await Delivery.findById(req.params.id);
  if (!delivery) return res.status(404).json({ message: 'Not found' });

  // optionally validate status transitions here
  delivery.status = status;
  await delivery.save();

  // update order status mapping
  const order = await Order.findById(delivery.order);
  if (status === 'delivered') order.status = 'delivered';
  else if (status === 'picked_up') order.status = 'dispatched';
  else order.status = 'in_transit';
  await order.save();

  res.json({ delivery, order });
};
