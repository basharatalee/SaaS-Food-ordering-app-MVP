const Payment = require('../models/Payment');
const Order = require('../models/Order');
const paymentService = require('../services/paymentService');

exports.createPaymentIntent = async (req, res) => {
  const { orderId } = req.body;
  const order = await Order.findById(orderId);
  if (!order) return res.status(404).json({ message: 'Order not found' });
  if (String(order.customer) !== String(req.user._id)) return res.status(403).json({ message: 'Forbidden' });

  // create payment record on our side
  const payment = await Payment.create({
    order: order._id,
    amount: order.total,
    currency: 'usd',
    provider: 'stripe',
    status: 'created'
  });

  // create provider intent
  const { clientSecret, providerPaymentId } = await paymentService.createPaymentIntent({
    amount: order.total,
    currency: 'usd',
    metadata: { orderId: String(order._id), paymentId: String(payment._id) }
  });

  payment.providerPaymentId = providerPaymentId;
  await payment.save();

  res.json({ clientSecret, paymentId: payment._id });
};

exports.handleStripeWebhook = async (req, res) => {
  // raw body is required by stripe; ensure your express config on webhook route handles raw body
  const event = paymentService.constructEventFromRequest(req);
  if (!event) return res.status(400).send(`Webhook signature verification failed.`);

  const stripeEventType = event.type;
  const data = event.data.object;

  if (stripeEventType === 'payment_intent.succeeded') {
    const metadata = data.metadata || {};
    const payment = await Payment.findById(metadata.paymentId);
    if (payment) {
      payment.status = 'succeeded';
      payment.providerPaymentId = data.id;
      await payment.save();

      const order = await Order.findById(payment.order);
      order.status = 'paid';
      await order.save();
    }
  } else if (stripeEventType === 'payment_intent.payment_failed') {
    const metadata = data.metadata || {};
    const payment = await Payment.findById(metadata.paymentId);
    if (payment) {
      payment.status = 'failed';
      await payment.save();
    }
  }

  res.json({ received: true });
};
