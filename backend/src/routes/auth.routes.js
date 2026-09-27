import express from "express";
import { loginUser, registerUser, verifyEmail } from "../controllers/auth.controller.js";
import { registerValidator } from "../validator/auth.validator.js";

const authRouter = express.Router();

authRouter.post("/register", registerValidator, registerUser);
authRouter.get("/verify-email",verifyEmail)
authRouter.post("/login",loginUser)

export default authRouter;
