import express from "express";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import authRouter from "./routes/auth.routes.js";
import cors from "cors";
import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import { ConfigDB } from "./config/config.js";
import productRouter from "./routes/product.routes.js";
import cartRouter from "./routes/cart.routes.js";
import wishlistRouter from "./routes/wishlist.routes.js";

const app = express();
console.log("🔥 APP.JS LOADED");
app.use((req, res, next) => {
  console.log("🔥 REQUEST REACHED APP");

  console.log("METHOD:", req.method);

  console.log("URL:", req.url);

  next();
});

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);


app.use(morgan("dev"));
app.use(express.json());
app.use(cookieParser());
app.use(passport.initialize());

passport.use(
  new GoogleStrategy(
    {
      clientID: ConfigDB.GOOGLE_CLIENT_ID,
      clientSecret: ConfigDB.GOOGLE_CLIENT_SECRET,
      callbackURL: "http://localhost:3000/api/auth/google/callback",
    },
    (accessToken, refreshToken, profile, done) => {
      // Here, you would typically find or create a user in your database
      // For this example, we'll just return the profile
      return done(null, profile);
    },
  ),
);
app.use("/api/auth", authRouter);
app.use("/api/products", productRouter);
app.use("/api/cart", cartRouter);
app.use("/api/wishlist",wishlistRouter)

export default app;
