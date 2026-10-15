# 🕶️ SNITCH — Luxury Menswear & Atelier E-Commerce Platform

[![Live Demo](https://img.shields.io/badge/Demo-Live%20Store-emerald?style=for-the-badge&logo=vercel)](https://snitch-store.vercel.app)
[![API Status](https://img.shields.io/badge/API-Live%20Status-blue?style=for-the-badge&logo=fastapi)](https://snitch-five.vercel.app/health)
[![Tech Stack](https://img.shields.io/badge/Stack-MERN%20%2B%20Vite%20%2B%20Tailwind%20v4-black?style=for-the-badge)](https://github.com/Ashishkr191519/snitch)
[![License](https://img.shields.io/badge/License-ISC-gray?style=for-the-badge)](#)

> **"Wear Your Statement."**  
> A production-grade, full-stack luxury menswear e-commerce platform inspired by the minimalist aesthetic of high-fashion ateliers. Built with modern full-stack architecture, end-to-end security hardening, and native mobile responsiveness.

---

## 🌐 Live Deployments

| Component | Cloud Platform | Live URL |
| :--- | :--- | :--- |
| **Storefront (Frontend)** | Vercel Edge CDN | [https://snitch-store.vercel.app](https://snitch-store.vercel.app) |
| **REST API (Backend)** | Vercel Serverless | [https://snitch-five.vercel.app](https://snitch-five.vercel.app) |
| **Health Monitoring** | Vercel Serverless | [https://snitch-five.vercel.app/health](https://snitch-five.vercel.app/health) |

---

## ✨ Key Features

### 🛍️ Client & Shopper Experience
- **Quiet Luxury Aesthetics**: Editorial design system featuring curated typography, monochrome palette, and subtle micro-interactions.
- **100% Mobile Responsive**: Dedicated mobile layouts for Landing (`/`), Login (`/auth/login`), and Register (`/auth/register`) with optimized touch targets and zero horizontal overflow.
- **Robust Authentication**:
  - Email/Password authentication with cryptographically signed email verification tokens.
  - One-click Google OAuth 2.0 integration.
  - Cross-site HTTP-only secure cookie sessions with SameSite protection.
- **Product Catalog & Variant Matrix**: Dynamic sizing, color selection, real-time stock indicators, and high-resolution image galleries.
- **Smart Cart & Wishlist**: Global state persistence via Redux Toolkit with optimistic UI updates.
- **Razorpay Payment Gateway**: Seamless checkout with signature verification and automated order reconciliation.
- **Order Tracking**: Order lifecycle management with real-time status indicators.

### 👔 Seller & Merchant Dashboard
- **Seller Workspace (`/seller/dashboard`)**: Role-based access control protecting seller-exclusive routes.
- **Product Publishing**: Multi-image asset pipeline integrated with ImageKit SDK.
- **Inventory Control**: Real-time management of product variants, pricing, and stock levels.

---

## 🛡️ Production Security & Architecture

The application implements industry-standard defenses:

```
                  ┌──────────────────────────────┐
                  │   Vercel Edge CDN (SSL/TLS)  │
                  └──────────────┬───────────────┘
                                 │
             ┌───────────────────┴───────────────────┐
             ▼                                       ▼
  ┌─────────────────────┐                 ┌─────────────────────┐
  │   React 19 (Vite)   │                 │ Express 5 API       │
  │   SPA Storefront    │──── REST API ──▶│ Serverless Function │
  │   (snitch-store)    │◀─── Cookies ────│ (snitch-five)       │
  └─────────────────────┘                 └──────────┬──────────┘
                                                     │
                                       ┌─────────────┴─────────────┐
                                       ▼                           ▼
                            ┌─────────────────────┐     ┌─────────────────────┐
                            │   MongoDB Atlas     │     │  Third-Party APIs   │
                            │  (Connection Pool)  │     │  Razorpay, ImageKit │
                            └─────────────────────┘     └─────────────────────┘
```

1. **Serverless MongoDB Connection Pooling**: Cached Mongoose connection handling (`readyState` reuse) eliminating cold-start connection timeouts on Vercel Serverless.
2. **Rate Limiting**: `express-rate-limit` brute-force shields (25 req/15min on auth endpoints, 400 req/15min on general APIs).
3. **NoSQL Injection Sanitization**: Custom in-place query sanitizer preventing MongoDB operator injection (`$gt`, `$where`) compatible with Express 5.
4. **Helmet Security**: Automated security HTTP headers with cross-origin resource policy.
5. **Dynamic CORS & Cookies**: Secure cross-origin sharing supporting production and preview deployments with `SameSite: None` and `Secure: true`.

---

## 🛠️ Technology Stack

### Frontend
- **Library/Framework**: React 19, Vite
- **Styling**: Tailwind CSS v4, Vanilla CSS Design System
- **State Management**: Redux Toolkit, React-Redux
- **Routing**: React Router v7
- **Form Handling**: React Hook Form
- **Icons**: Lucide React
- **Payments**: React Razorpay

### Backend
- **Runtime**: Node.js (ES Modules)
- **Framework**: Express.js 5
- **Database**: MongoDB Atlas with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens), Passport.js, Google OAuth 2.0
- **Security**: Helmet, express-rate-limit, express-mongo-sanitize, cookie-parser
- **File Storage**: ImageKit SDK
- **Email Service**: Nodemailer with Gmail SMTP / OAuth
- **Payments**: Razorpay Node SDK

---

## 📂 Project Architecture

```plaintext
snitch/
├── backend/
│   ├── api/
│   │   └── index.js             # Vercel Serverless Function entry point
│   ├── src/
│   │   ├── config/              # Database, credentials, & environment validation
│   │   ├── controllers/         # Auth, Product, Cart, and Order controllers
│   │   ├── dao/                 # Data Access Objects (DB aggregation queries)
│   │   ├── middleware/          # JWT auth, seller guard, validation
│   │   ├── models/              # Mongoose schemas (User, Product, Cart, Payment)
│   │   ├── routes/              # Express API route modules
│   │   ├── services/            # Email and cloud media services
│   │   └── app.js               # Express application configuration & security
│   ├── server.js                # Local development server runner
│   ├── vercel.json              # Backend Vercel serverless routing
│   └── package.json
│
├── frontend/
│   ├── public/                  # Brand assets, high-res fashion campaigns
│   ├── src/
│   │   ├── features/            # Feature-driven modular architecture
│   │   │   ├── auth/            # Login, Register, Google OAuth, auth slice
│   │   │   ├── cart/            # Cart page, orders, checkout
│   │   │   ├── home/            # Navigation, landing, product details
│   │   │   └── products/        # Catalog, seller dashboard, inventory
│   │   ├── router/              # Client-side route declarations
│   │   ├── store/               # Redux store configuration
│   │   ├── App.jsx              # Atmospheric brand landing page
│   │   └── main.jsx
│   ├── vercel.json              # Frontend SPA fallback rewrite configuration
│   ├── vite.config.js
│   └── package.json
│
└── README.md
```

---

## ⚙️ Environment Configuration

### Backend (`backend/.env`)

```env
# Server
PORT=3000
NODE_ENV=development

# Database
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/snitch

# Security & Tokens
JWT_SECRET=your_super_secret_jwt_key
COOKIE_SECRET=your_cookie_signing_secret

# URLs (Local Defaults)
CLIENT_URL=http://localhost:5173
SERVER_URL=http://localhost:3000

# Google OAuth & Email
GOOGLE_CLIENT_ID=your_google_client_id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_REFRESH_TOKEN=your_google_refresh_token
GOOGLE_USER=your_gmail_account@gmail.com

# Cloud Storage & Payment
IMAGE_KIT_PRIVATE_KEY=your_imagekit_private_key
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

### Frontend (`frontend/.env`)

```env
# Leave blank for local development (uses Vite proxy)
# Set to live backend URL for production
VITE_API_URL=https://snitch-five.vercel.app
```

---

## 🚀 Local Development Setup

### Prerequisites
- Node.js (v18.0.0 or higher)
- npm or pnpm
- MongoDB Atlas cluster or local MongoDB instance

### 1. Clone the Repository
```bash
git clone https://github.com/Ashishkr191519/snitch.git
cd snitch
```

### 2. Setup & Run Backend
```bash
cd backend
npm install
# Create .env using the template above
npm run dev
# Server runs on http://localhost:3000
```

### 3. Setup & Run Frontend
```bash
cd ../frontend
npm install
npm run dev
# Client runs on http://localhost:5173
```

---

## 📜 Deployment Guide

Both frontend and backend are configured for zero-config deployment on **Vercel**:

1. **Deploy Backend**:
   - Import repository to Vercel.
   - Set **Root Directory** to `backend`.
   - Add backend environment variables.
2. **Deploy Frontend**:
   - Import repository to Vercel as a second project.
   - Set **Root Directory** to `frontend`.
   - Add `VITE_API_URL` pointing to your deployed backend.
3. **Link**:
   - Set `CLIENT_URL` in the backend project to your frontend URL.

---

## 📄 License

This project is licensed under the [ISC License](LICENSE).

---

<p align="center">
  Crafted with passion for authentic menswear aesthetics · <b>SNITCH</b>
</p>
