# Delivery + Payment API

## Setup
1. copy `.env.example` to `.env` and fill values.
2. `npm install`
3. `npm run seed` to create admin user
4. `npm run dev`

## Endpoints
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/orders` (customer)
- `GET /api/orders/:id`
- `POST /api/orders/:id/assign` (admin)
- `GET /api/delivery` (role-based)
- `PATCH /api/delivery/:id/status` (courier/admin)
- `POST /api/payments/create-intent` (customer)
- `POST /api/payments/webhook` (stripe webhook)
