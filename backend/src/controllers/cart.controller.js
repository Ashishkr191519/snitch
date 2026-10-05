import cartModel from "../models/cart.model.js";
import productModel from "../models/product.model.js";
import { stockOfVariant } from "../dao/stock.dao.js";

export const addToCart = async (req, res) => {
  const { productId, variantId } = req.params;
  const { quantity = 1 } = req.body;

  const userId = req.user._id;

  const product = await productModel.findOne({
    _id: productId,
    "variants._id": variantId,
  });

  if (!product) {
    return res.status(404).json({
      success: false,
      message: "Product or variant not found",
    });
  }

  const variant = product.variants.id(variantId);

  if (!variant) {
    return res.status(404).json({
      success: false,
      message: "Variant not found",
    });
  }

  if (variant.stock < quantity) {
    return res.status(400).json({
      success: false,
      message: "Insufficient stock",
    });
  }

  let cart = await cartModel.findOne({ user: userId });

  if (!cart) {
    cart = await cartModel.create({
      user: userId,
      items: [
        {
          product: productId,
          variants: variantId,
          quantity,
          price: {
            amount: variant.price?.amount ?? product.price.amount,
            currency: product.price.currency,
          },
        },
      ],
    });
  } else {
    // IMPORTANT:
    // Product + Variant dono match hone chahiye
    const existingItem = cart.items.find(
      (item) =>
        item.product.toString() === productId &&
        item.variants.toString() === variantId,
    );

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.items.push({
        product: productId,
        variants: variantId,
        quantity,
        price: {
          amount: variant.price?.amount ?? product.price.amount,
          currency: product.price.currency,
        },
      });
    }

    await cart.save();
  }

  return res.status(200).json({
    success: true,
    message: "Product added to cart",
    cart,
  });
};
export const getCart = async (req, res) => {
  try {
    const user = req.user;

    let cart = await cartModel
      .findOne({ user: user._id })
      .populate("items.product");

    if (!cart) {
      cart = await cartModel.create({
        user: user._id,
      });
    }

    return res.status(200).json({
      message: "Cart fetched successfully",
      success: true,
      cart,
    });
  } catch (error) {
    console.error("Get cart error:", error);

    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};
