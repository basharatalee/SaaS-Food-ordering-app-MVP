const Order = require('../models/Order');
const Delivery = require('../models/Delivery');
const Payment = require('../models/Payment');
const courierService = require('../services/courierService');

exports.createOrder = async (req, res) => {
  const { items, pickupAddress, dropoffAddress, deliveryFee = 0 } = req.body;
  if (!items || !items.length) return res.status(400).json({ message: 'items required' });

  const subtotal = items.reduce((s, it) => s + it.qty * it.price, 0);
  const total = subtotal + deliveryFee;

  const order = await Order.create({
    customer: req.user._id,
    items,
    subtotal,
    deliveryFee,
    total,
    status: 'pending'
  });

  // create delivery document
  const delivery = await Delivery.create({
    order: order._id,
    pickupAddress,
    dropoffAddress,
    status: 'pending'
  });

  order.delivery = delivery._id;
  await order.save();

  res.status(201).json({ order });
};

exports.getOrder = async (req, res) => {
  const order = await Order.findById(req.params.id).populate('delivery').populate('payment');
  if (!order) return res.status(404).json({ message: 'Order not found' });
  // allow customers only to fetch their orders, admins can fetch any
  if (req.user.role === 'customer' && String(order.customer) !== String(req.user._id)) {
    return res.status(403).json({ message: 'Forbidden' });
  }
  res.json({ order });
};

exports.assignCourier = async (req, res) => {
  // admin/courier only
  const { courierId } = req.body;
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ message: 'Order not found' });

  const delivery = await Delivery.findById(order.delivery);
  if (!delivery) return res.status(404).json({ message: 'Delivery not found' });

  // mock courier assignment via courierService
  const tracking = await courierService.assignCourier({
    orderId: order._id,
    courierId,
    pickup: delivery.pickupAddress,
    dropoff: delivery.dropoffAddress
  });

  delivery.courier = courierId;
  delivery.trackingId = tracking.trackingId;
  delivery.status = 'assigned';
  await delivery.save();

  order.status = 'processing';
  await order.save();

  res.json({ order, delivery });
};
