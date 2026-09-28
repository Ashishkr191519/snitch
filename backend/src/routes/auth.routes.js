import express from "express";
import {
    googleCallback,
  loginUser,
  registerUser,
  verifyEmail,
} from "../controllers/auth.controller.js";
import { registerValidator } from "../validator/auth.validator.js";
import passport from "passport";

const authRouter = express.Router();

authRouter.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] }),
);
authRouter.get('/google/callback',
  passport.authenticate('google', { session: false,failureRedirect:"http://localhost:5173/auth/login" }),googleCallback)
authRouter.post("/register", registerValidator, registerUser);
authRouter.get("/verify-email", verifyEmail);
authRouter.post("/login", loginUser);

export default authRouter;
