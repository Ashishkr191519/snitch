import cartModel from "../models/cart.model.js";
import productModel from "../models/product.model.js";
import { stockOfVariant } from "../dao/stock.dao.js";
import mongoose from "mongoose";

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

    let cart = await cartModel.aggregate([
      {
        $match: {
          user: new mongoose.Types.ObjectId(user._id),
        },
      },
      { $unwind: { path: "$items" } },
      {
        $lookup: {
          from: "products",
          localField: "items.product",
          foreignField: "_id",
          as: "items.product",
        },
      },
      { $unwind: { path: "$items.product" } },
      {
        $unwind: { path: "$items.product.variants" },
      },
      {
        $match: {
          $expr: {
            $eq: ["$items.variants", "$items.product.variants._id"],
          },
        },
      },
      {
        $addFields: {
          itemPrice: {
            price: {
              $multiply: [
                "$items.quantity",
                "$items.product.variants.price.amount",
              ],
            },
            currency: "$items.product.variants.price.currency",
          },
        },
      },
      {
        $group: {
          _id: "$_id",
          totalPrice: { $sum: "$itemPrice.price" },
          currency: {
            $first: "$itemPrice.currency",
          },
          items: { $push: "$items" },
        },
      },
    ]);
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
export const incrementQuantity = async (req, res) => {
  const { productId, variantId } = req.params;

  const product = await productModel.findOne({
    _id: productId,
    "variants._id": variantId,
  });

  if (!product) {
    return res.status(400).json({
      message: "Product Not Found",
      success: false,
    });
  }
  const cart = await cartModel.findOne({ user: req.user._id });
  if (!cart) {
    return res.status(400).json({
      message: "Cart Not Found",
      success: false,
    });
  }
  const itemQuantityInCart =
    cart.items.find(
      (item) =>
        item.product.toString() === productId &&
        item.variants?.toString() === variantId,
    ).quantity || 0;
  const stock = await stockOfVariant(productId, variantId);

  if (itemQuantityInCart + 1 > stock) {
    return res.status(400).json({
      message: "There is not Enough product in stock",
      success: false,
    });
  }
  await cartModel.findOneAndUpdate(
    {
      user: req.user._id,
      "items.product": productId,
      "items.variants": variantId,
    },
    { $inc: { "items.$.quantity": 1 } },
    { new: true },
  );
  return res.status(200).json({
    message: "Cart Item increased successfully",
  });
};
export const decrementQuantity = async (req, res) => {
  const { productId, variantId } = req.params;

  const product = await productModel.findOne({
    _id: productId,
    "variants._id": variantId,
  });

  if (!product) {
    return res.status(400).json({
      message: "Product Not Found",
      success: false,
    });
  }
  const cart = await cartModel.findOne({ user: req.user._id });
  if (!cart) {
    return res.status(400).json({
      message: "Cart Not Found",
      success: false,
    });
  }
  const itemQuantityInCart =
    cart.items.find(
      (item) =>
        item.product.toString() === productId &&
        item.variants?.toString() === variantId,
    ).quantity || 0;
  const stock = await stockOfVariant(productId, variantId);

  if (itemQuantityInCart <= 1) {
    return res.status(400).json({
      message: "There is no product in Cart",
      success: false,
    });
  }
  await cartModel.findOneAndUpdate(
    {
      user: req.user._id,
      "items.product": productId,
      "items.variants": variantId,
    },
    { $inc: { "items.$.quantity": -1 } },
    { new: true },
  );
  return res.status(200).json({
    message: "Cart Item decresed successfully",
  });
};
export const removeItem = async (req, res) => {
  try {
    const { productId, variantId } = req.params;

    const cart = await cartModel.findOne({ user: req.user._id });
    if (!cart) {
      return res
        .status(404)
        .json({ success: false, message: "Cart not found" });
    }

    const before = cart.items.length;

    cart.items = cart.items.filter(
      (item) =>
        !(
          item.product.toString() === productId &&
          item.variants.toString() === variantId
        ),
    );

    if (cart.items.length === before) {
      return res
        .status(404)
        .json({ success: false, message: "Item not found in cart" });
    }

    await cart.save();

    return res.status(200).json({ success: true, message: "Item removed" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
