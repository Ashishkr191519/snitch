import express from "express";
import { authenticateSeller, authenticateUser } from "../middleware/auth.middleware.js";
import {
  createProduct,
  getAllProduct,
  getSellerProducts,
  getSpecificProductDetails,
} from "../controllers/product.controller.js";
import multer from "multer";
import { createProductValidator } from "../validator/product.validator.js";

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024,
  },
});

// seller side product routes

const productRouter = express.Router();

productRouter.post(
  "/",
  authenticateSeller,
  upload.array("images", 7),
  createProductValidator,
  createProduct,
);

productRouter.get("/seller", authenticateSeller, getSellerProducts);

// Buyer Side Product Routes

productRouter.get("/",authenticateUser,getAllProduct)
productRouter.get("/:productId",authenticateUser,getSpecificProductDetails)

export default productRouter;
