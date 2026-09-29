import { body, validationResult } from "express-validator";

function validationRequest(req, res, next) {
  const error = validationResult(req);

  if (!error.isEmpty()) {
    return res.status(400).json({
      message: "Validation error",
      errors: error.array(),
    });
  }

  next();
}

export const createProductValidator = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Product title is required")
    .isLength({ min: 3, max: 100 })
    .withMessage("Product title must be between 3 and 100 characters"),

  body("description")
    .trim()
    .notEmpty()
    .withMessage("Product description is required")
    .isLength({ min: 10, max: 1000 })
    .withMessage(
      "Product description must be between 10 and 1000 characters",
    ),

  body("priceAmount")
    .notEmpty()
    .withMessage("Product price is required")
    .isFloat({ min: 0 })
    .withMessage("Product price must be a valid positive number"),

  body("priceCurrency")
    .optional()
    .isIn(["USD", "INR", "EUR"])
    .withMessage("Currency must be USD, INR or EUR"),

  validationRequest,
];