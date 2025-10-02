const Stripe = require('stripe');
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

exports.createPaymentIntent = async ({ amount, currency = 'usd', metadata = {} }) => {
  // Stripe expects amount in cents
  const amountInCents = Math.round(amount * 100);
  const intent = await stripe.paymentIntents.create({
    amount: amountInCents,
    currency,
    metadata
  });
  return { clientSecret: intent.client_secret, providerPaymentId: intent.id };
};

// For webhooks: construct event using raw body and webhook secret
exports.constructEventFromRequest = (req) => {
  const signature = req.headers['stripe-signature'];
  if (!signature || !process.env.STRIPE_WEBHOOK_SECRET) {
    // fallback: if no webhook secret set, return req.body (for testing only)
    return req.body;
  }
  try {
    return stripe.webhooks.constructEvent(req.rawBody, signature, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    console.error('Stripe webhook verification failed:', err.message);
    return null;
  }
};
