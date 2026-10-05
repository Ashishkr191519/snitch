import express from "express";
import { authenticateUser } from "../middleware/auth.middleware.js";
import {
  addToCartValidator,
  validateIncrement,
  validateRemove,
} from "../validator/cart.validator.js";
import { addToCart, decrementQuantity, getCart, incrementQuantity, removeItem } from "../controllers/cart.controller.js";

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

export default cartRouter;
