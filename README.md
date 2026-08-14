# 🍕 Pizza Delivery App — Full-Stack Setup Guide

A complete pizza ordering and management platform built with:
- **Frontend:** React 19 + Vite + Tailwind CSS v4
- **Backend:** Node.js + Express.js
- **Database:** MongoDB Atlas (cloud)
- **Payments:** Razorpay (test mode)
- **Real-time:** Socket.IO
- **Email:** Nodemailer
- **Jobs:** node-cron

---

## 📁 Project Structure

```
PizzaDeliveryApp/
├── Frontend/          # React app (Vite)
└── backend/           # Express API server
```

---

## 🚀 Quick Start

### 1. Set up MongoDB Atlas

1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas) → create a free account
2. Create a **free M0 cluster**
3. Under **Database Access** → create a DB user with read/write permissions
4. Under **Network Access** → add `0.0.0.0/0` to IP allowlist (or your specific IP)
5. Click **Connect** → **Connect your application** → copy the connection string
6. Replace `<password>` in the string with your DB user's password

### 2. Get Razorpay Test Keys

1. Go to [razorpay.com](https://razorpay.com) → create an account
2. Go to **Settings → API Keys** → select **Test Mode**
3. Click **Generate Key** → copy `Key ID` and `Key Secret`

### 3. Configure Backend

```bash
cd backend
cp .env.example .env
```

Edit `.env` with your real values:

```env
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/pizzaapp?retryWrites=true&w=majority
JWT_SECRET=some_long_random_secret_here_at_least_32_chars
JWT_ADMIN_SECRET=another_long_random_admin_secret_here
RAZORPAY_KEY_ID=rzp_test_XXXXXXXXXXXXXXXX
RAZORPAY_KEY_SECRET=your_razorpay_secret
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your.email@gmail.com
SMTP_PASS=your_app_password          # Gmail: use App Password, not account password
EMAIL_FROM="Pizza App <no-reply@example.com>"
ADMIN_ALERT_EMAIL=admin@example.com
```

### 4. Configure Frontend

```bash
cd Frontend
cp .env.example .env
```

Edit `.env`:

```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_RAZORPAY_KEY_ID=rzp_test_XXXXXXXXXXXXXXXX   # same Key ID as backend
```

### 5. Seed the Database

```bash
cd backend
npm run seed
```

This creates:
- 6 menu pizzas
- 21 inventory items (5 bases, 5 sauces, 3 cheeses, 8 vegetables)
- 1 default admin account (`admin@pizzaapp.com` / `Admin@123456` — change via env)

### 6. Run the Application

**Terminal 1 — Backend:**
```bash
cd backend
npm run dev
# API running at http://localhost:5000
```

**Terminal 2 — Frontend:**
```bash
cd Frontend
npm run dev
# App running at http://localhost:3000
```

---

## 🔑 Default Credentials

| Role | URL | Email | Password |
|------|-----|-------|----------|
| Admin | `/admin/login` | `admin@pizzaapp.com` | `Admin@123456` |
| User | Register via homepage | — | — |

> ⚠️ Change `SEED_ADMIN_PASSWORD` in `.env` before deploying to production.

---

## 💳 Testing Razorpay Payments

The app runs in **Razorpay test mode**. Use these test card details:

| Field | Value |
|-------|-------|
| Card Number | `4111 1111 1111 1111` |
| Expiry | Any future date |
| CVV | Any 3 digits |
| OTP | `1234` (if prompted) |

Or in the Razorpay test modal, simply click **"Success"** to simulate a successful payment.

---

## 📦 App Features

### User Flow
1. Browse menu on homepage → Add items to cart
2. Login / Register (email verification required)
3. Build a custom pizza at `/builder` (pulls live inventory)
4. Checkout via Razorpay → payment verification → order created
5. Track order live at `/orders` — status updates in real time via Socket.IO

### Admin Flow
1. Go to `/admin/login` (separate from user login)
2. **Orders tab** — view all orders, update status (triggers live user update)
3. **Inventory tab** — view/edit stock quantities and low-stock thresholds

### Real-time Updates
- Uses **Socket.IO** WebSocket connections
- Users join a private room (`userId`) on the Orders page
- When admin changes order status → server emits `order:status-updated` to that room
- User's orders page updates status instantly without refresh

---

## 📧 Testing Low-Stock Email Alerts

The cron job runs every 30 minutes by default. To trigger it manually:

```bash
# From the backend directory, open Node REPL
node -e "
require('./src/config/env');
const connectDB = require('./src/config/db');
const { checkLowStock } = require('./src/services/cronJobs');
connectDB().then(() => checkLowStock()).then(() => process.exit(0));
"
```

Or temporarily set low thresholds in the DB via the admin inventory panel and wait for the next cron tick.

To change the schedule, update `LOW_STOCK_CHECK_CRON` in `.env`:
```env
LOW_STOCK_CHECK_CRON=*/5 * * * *   # every 5 minutes for testing
```

---

## 🔒 Security Notes

- All passwords hashed with **bcrypt** (saltRounds: 12)
- JWT stored in **localStorage** — Auth header `Bearer <token>` on API calls
- User tokens and Admin tokens use **different secrets** — admin routes cryptographically reject user tokens
- Email verification tokens and password reset tokens are **SHA-256 hashed** before DB storage
- Rate limiting on all auth routes (15 requests / 15 min)
- CORS restricted to `CLIENT_ORIGIN` env var only

---

## 🛠️ API Health Check

```
GET http://localhost:5000/api/health
```

Should return: `{ "success": true, "message": "Pizza App API is running 🍕" }`
