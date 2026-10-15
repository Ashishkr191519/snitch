import jwt from "jsonwebtoken";
import { ConfigDB } from "../config/config.js";
import userModel from "../models/user.model.js";

// Helper to extract token from either HTTP-only cookie or Authorization header
const extractToken = (req) => {
  if (req.cookies && req.cookies.token) {
    return req.cookies.token;
  }
  const authHeader = req.headers.authorization || req.headers.Authorization;
  if (authHeader && authHeader.startsWith("Bearer ")) {
    return authHeader.substring(7).trim();
  }
  return null;
};

export const authenticateUser = async (req, res, next) => {
  const token = extractToken(req);

  if (!token) {
    return res.status(401).json({
      message: "Unauthorized",
    });
  }

  try {
    const decode = jwt.verify(token, ConfigDB.JWT_SECRET);
    const user = await userModel.findById(decode.id);

    if (!user) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    req.user = user;
    next();
  } catch (error) {
    console.error("Auth verification error:", error.message);
    return res.status(401).json({
      message: "Unauthorized",
    });
  }
};

export const authenticateSeller = async (req, res, next) => {
  const token = extractToken(req);

  if (!token) {
    return res.status(401).json({
      message: "Unauthorized",
    });
  }

  try {
    const decode = jwt.verify(token, ConfigDB.JWT_SECRET);
    const user = await userModel.findById(decode.id);

    if (!user) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    if (user.role !== "seller") {
      return res.status(403).json({
        message: "Forbidden",
      });
    }

    req.user = user;
    next();
  } catch (error) {
    console.error("Seller auth verification error:", error.message);
    return res.status(401).json({
      message: "Unauthorized",
    });
  }
};
