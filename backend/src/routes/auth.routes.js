import express from "express";
import {
  getMe,
  googleCallback,
  loginUser,
  registerUser,
  verifyEmail,
  logoutUser,
  forgotPassword,
  resetPassword,
  getSellerStatus,
} from "../controllers/auth.controller.js";
import {
  registerValidator,
  forgotPasswordValidator,
  resetPasswordValidator,
} from "../validator/auth.validator.js";
import passport from "passport";
import { authenticateUser } from "../middleware/auth.middleware.js";

const authRouter = express.Router();

authRouter.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] }),
);
authRouter.get(
  "/google/callback",
  (req, res, next) => {
    const clientUrl = process.env.CLIENT_URL || "http://localhost:5173";
    passport.authenticate("google", {
      session: false,
      failureRedirect: `${clientUrl}/auth/login?error=oauth_failed`,
    })(req, res, next);
  },
  googleCallback,
);
authRouter.post("/register", registerValidator, registerUser);
authRouter.get("/seller-status", getSellerStatus);
authRouter.get("/verify-email", verifyEmail);
authRouter.post("/login", loginUser);
authRouter.post("/forgot-password", forgotPasswordValidator, forgotPassword);
authRouter.post("/reset-password", resetPasswordValidator, resetPassword);
authRouter.get("/getMe", authenticateUser, getMe);
authRouter.post("/logout", logoutUser);

export default authRouter;
