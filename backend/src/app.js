import express from "express";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";

import mongoSanitize from "express-mongo-sanitize";

import authRouter from "./routes/auth.routes.js";
import productRouter from "./routes/product.routes.js";
import cartRouter from "./routes/cart.routes.js";
import wishlistRouter from "./routes/wishlist.routes.js";
import { ConfigDB } from "./config/config.js";
import { connectToDB } from "./config/db.js";

const app = express();

// =========================================================
// 1. TRUST PROXY (REQUIRED FOR RENDER, VERCEL & CLOUD PROXIES)
// =========================================================
app.set("trust proxy", 1);

// =========================================================
// 2. HELMET (SECURE HTTP HEADERS)
// =========================================================
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
  })
);

// =========================================================
// 3. RATE LIMITING (DDOS & BRUTE FORCE PROTECTION)
// =========================================================

// General Limiter: 15 minutes me max 400 requests per IP
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 400,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests from this IP, please try again after 15 minutes.",
  },
});
app.use("/api", apiLimiter);

// Auth Limiter: 15 minutes me max 25 login/register attempts (Brute Force shield)
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 25,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many authentication attempts. Please try again after 15 minutes.",
  },
});
app.use("/api/auth/login", authLimiter);
app.use("/api/auth/register", authLimiter);

// =========================================================
// 4. DYNAMIC CORS PROTECTION (LOCALHOST + PRODUCTION VERCEL)
// =========================================================
const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:3000",
  process.env.CLIENT_URL,
].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (like mobile apps, curl, server-to-server)
      if (!origin) return callback(null, true);

      // Allow localhost or any Vercel deployment preview/production
      if (
        allowedOrigins.includes(origin) ||
        origin.endsWith(".vercel.app")
      ) {
        return callback(null, true);
      }
      return callback(new Error("CORS: Not allowed by Snitch Security Policy"));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
  })
);

// =========================================================
// 5. BODY PARSERS & LOGGING
// =========================================================
app.use(morgan("dev"));
app.use(express.json({ limit: "10mb" })); // Prevent large JSON payload attacks
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use(cookieParser());
// Express 5 compatible Mongo Operator Sanitizer (NoSQL injection prevention)
app.use((req, res, next) => {
  if (req.body) mongoSanitize.sanitize(req.body);
  if (req.params) mongoSanitize.sanitize(req.params);
  if (req.query) {
    for (const key of Object.keys(req.query)) {
      if (key.startsWith("$") || key.includes(".")) {
        delete req.query[key];
      } else if (typeof req.query[key] === "object" && req.query[key] !== null) {
        mongoSanitize.sanitize(req.query[key]);
      }
    }
  }
  next();
});

app.use(passport.initialize());

// Google OAuth Strategy
passport.use(
  new GoogleStrategy(
    {
      clientID: ConfigDB.GOOGLE_CLIENT_ID || "dummy_client_id",
      clientSecret: ConfigDB.GOOGLE_CLIENT_SECRET || "dummy_secret",
      callbackURL:
        process.env.NODE_ENV === "production"
          ? `${process.env.SERVER_URL || ""}/api/auth/google/callback`
          : "http://localhost:3000/api/auth/google/callback",
    },
    (accessToken, refreshToken, profile, done) => {
      return done(null, profile);
    }
  )
);

// Ensure DB is connected for serverless invocations
app.use(async (req, res, next) => {
  try {
    await connectToDB();
    next();
  } catch (error) {
    console.error("Database connection error in request:", error.message);
    return res.status(503).json({
      success: false,
      message: "Database connection temporarily unavailable",
    });
  }
});

// =========================================================
// 6. API ROUTES
// =========================================================
app.use("/api/auth", authRouter);
app.use("/api/products", productRouter);
app.use("/api/cart", cartRouter);
app.use("/api/wishlist", wishlistRouter);

// Root route (for Vercel deployment verification)
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    service: "Snitch API",
    status: "online",
    environment: process.env.NODE_ENV || "development",
  });
});

// Health Check Route (Vercel / Cloud monitoring ke liye)
app.get("/health", (req, res) => {
  res.status(200).json({ status: "healthy", timestamp: new Date().toISOString() });
});

export default app;
