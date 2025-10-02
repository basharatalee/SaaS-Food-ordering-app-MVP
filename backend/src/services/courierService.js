// Mock courier service
// Replace with real courier API integration (e.g., Fetch to courier provider)
const assignCourier = async ({ orderId, courierId, pickup, dropoff }) => {
  // pretend we call external API and get a tracking id + estimated time
  return {
    trackingId: `TRK-${orderId.toString().slice(-6)}-${Date.now().toString().slice(-4)}`,
    estimatedAt: new Date(Date.now() + 1000 * 60 * 60 * 2) // +2 hours
  };
};

module.exports = { assignCourier };
