import express from "express";
import { authenticateUser } from "../middleware/auth.middleware.js";
import {
  addToCartValidator,
  validateIncrement,
  validateRemove,
} from "../validator/cart.validator.js";
import { addToCart, createCartOrder, decrementQuantity, getCart, incrementQuantity, removeItem, verifyCartOrder } from "../controllers/cart.controller.js";

const cartRouter = express.Router();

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
cartRouter.post('/payment/create/order',authenticateUser,createCartOrder)

cartRouter.post("/payment/verify/order",authenticateUser,verifyCartOrder)

export default cartRouter;
