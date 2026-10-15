import express from "express";
import {
  authenticateUser,
  authenticateSeller,
} from "../middleware/auth.middleware.js";
import {
  addToCartValidator,
  validateIncrement,
  validateRemove,
} from "../validator/cart.validator.js";
import {
  addToCart,
  createCartOrder,
  decrementQuantity,
  getCart,
  incrementQuantity,
  removeItem,
  verifyCartOrder,
  getMyOrders,
  getSellerOrders,
  updateOrderStatus,
} from "../controllers/cart.controller.js";

const cartRouter = express.Router();

// Cart Items Management
cartRouter.post(
  "/add/:productId/:variantId",
  authenticateUser,
  addToCartValidator,
  addToCart,
);
cartRouter.get("/", authenticateUser, getCart);
cartRouter.patch(
  "/quantity/increment/:productId/:variantId",
  authenticateUser,
  validateIncrement,
  incrementQuantity,
);
cartRouter.patch(
  "/quantity/decrement/:productId/:variantId",
  authenticateUser,
  validateIncrement,
  decrementQuantity,
);
cartRouter.delete(
  "/remove/:productId/:variantId",
  authenticateUser,
  validateRemove,
  removeItem,
);

// Payment & Checkout
cartRouter.post("/payment/create/order", authenticateUser, createCartOrder);
cartRouter.post("/payment/verify/order", authenticateUser, verifyCartOrder);

// Customer Orders & Tracking
cartRouter.get("/orders/my-orders", authenticateUser, getMyOrders);

// Seller Orders & Order Status Updates
cartRouter.get("/orders/seller-orders", authenticateSeller, getSellerOrders);
cartRouter.patch("/orders/status/:orderId", authenticateSeller, updateOrderStatus);

export default cartRouter;
