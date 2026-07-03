# Health Shield &mdash; Insurance App (MERN Stack)

A full-stack recreation of the "Health Shield" insurance app UI, built with **MongoDB, Express, React (Vite), and Node.js**. It covers all 8 screens from the design: Splash, Login, OTP verification, Create Account, Home, Plan Details, Payment, and Payment Success/Failed &mdash; plus a few supporting screens (Policies list, Plans catalog, Claims, Profile) to make the app fully navigable.

## Project structure

```
health-shield/
├── backend/          Express + Mongoose API
│   ├── config/db.js
│   ├── models/        User, Otp, Plan, Policy, Payment
│   ├── routes/         auth, users, plans, policies, payments
│   ├── middleware/auth.js
│   ├── seed.js         seeds sample insurance plans
│   └── server.js
└── frontend/          React + Vite + Tailwind
    └── src/
        ├── pages/       Splash, Login, Otp, CreateAccount, Home,
        │                PlansCatalog, PlanDetails, Payment,
        │                PaymentSuccess, PaymentFailed, Policies,
        │                Claims, Profile
        ├── components/  BottomNav
        ├── context/     AuthContext (token/user state)
        └── api/client.js (axios instance)
```

## Prerequisites

- Node.js 18+
- A MongoDB instance (local install, or a free MongoDB Atlas cluster)

## 1. Backend setup

```bash
cd backend
cp .env.example .env      # then edit MONGO_URI / JWT_SECRET if needed
npm install
npm run seed               # populates 3 sample insurance plans
npm run dev                # starts the API on http://localhost:5000
```

`.env` variables:

| Key | Description |
|---|---|
| `PORT` | API port (default `5000`) |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign auth tokens |
| `CLIENT_URL` | Frontend origin, for CORS (default `http://localhost:5173`) |

## 2. Frontend setup

```bash
cd frontend
cp .env.example .env       # VITE_API_URL should point at your backend
npm install
npm run dev                 # starts the app on http://localhost:5173
```

Open **http://localhost:5173** in your browser. The screens are designed mobile-first and center themselves in a phone-sized frame on larger viewports.

## How authentication works (demo mode)

There's no real SMS gateway wired up, so OTPs are generated server-side, logged to the backend console, and also returned to the frontend as `devOtp` so you can log in immediately without needing Twilio/MSG91 credentials. Swap the `console.log` in `backend/routes/authRoutes.js` for a real SMS provider call before deploying.

## Simulated payments

`POST /api/payments` simulates a payment gateway:
- A card number ending in `0000` always fails (useful for testing the Payment Failed screen).
- Otherwise there's a small random chance of failure, like a real gateway.
- Promo codes `HEALTH10` (10% off) and `WELCOME5` (5% off) are recognized by `POST /api/payments/quote`.

## Notes

- Illustrations from the original mockup (family photos, hospital corridor photo) are recreated with icons/gradients instead of the original images, since those are outside what can be reproduced here — swap in your own photography/illustrations in the relevant page components if you have licensed assets.
- This is a functional demo/reference implementation, not production-hardened: add rate limiting on OTP endpoints, input validation, and a real payment gateway integration (Razorpay/Stripe) before going live.
