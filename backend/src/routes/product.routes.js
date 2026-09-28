import express from "express";
import { authenticateSeller } from "../middleware/auth.middleware.js";
import { createProduct } from "../controllers/product.controller.js";
import multer from "multer";
import { createProductValidator } from "../validator/product.validator.js";

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024,
  },
});

const productRouter = express.Router();

productRouter.post(
  "/",
  authenticateSeller,
  createProductValidator,
  upload.array("images", 7),
  createProduct,
);

export default productRouter;
