import cartModel from "../models/cart.model.js";
import productModel from "../models/product.model.js";
import { stockOfVariant } from "../dao/stock.dao.js";
import { createOrders } from "../services/payement.service.js";
import { getCartDetails } from "../dao/cart.dao.js";
import paymentModel from "../models/payment.model.js";
import { validatePaymentVerification } from "razorpay/dist/utils/razorpay-utils.js";
import { ConfigDB } from "../config/config.js";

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

    let cart = await getCartDetails(user._id);

    // getCartDetails khaali tab deta hai jab cart document hai hi nahi,
    // ya uske items khaali hain ($unwind document ko hata deta hai)
    if (!cart) {
      let existing = await cartModel.findOne({ user: user._id });

      if (!existing) {
        existing = await cartModel.create({ user: user._id });
      }

      cart = {
        _id: existing._id,
        totalPrice: 0,
        currency: "INR",
        items: [],
      };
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
export const createCartOrder = async (req, res) => {
  const user = req.user;

  const cart = await getCartDetails(user._id);

  if (!cart) {
    return res.status(400).json({
      message: "Cart is Empty",
      success: false,
    });
  }

  const order = await createOrders({
    amount: cart.totalPrice,
    currency: cart.currency,
  });

  const payment = await paymentModel.create({
    user: req.user._id,
    razorpay: {
      orderId: order.id,
    },
    price: {
      amount: cart.totalPrice,
      currency: cart.currency,
    },
    orderItems: cart.items.map((item) => ({
      title: item.product.title,
      productId: item.product._id,
      variantId: item.variants._id,
      quantity: item.quantity,
      images: item.product.variants.images || item.product.images,
      description: item.product.description,
      price: {
        amount: item.product.variants.price.amount || item.product.price.amount,
        currency:
          item.product.variants.price.currency || item.product.price.currency,
      },
    })),
  });

  return res.status(200).json({
    message: "Order created Successfully",
    success: true,
    order,
  });
};
export const verifyCartOrder = async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
    req.body;
  const payment = await paymentModel.findOne({
    "razorpay.orderId": razorpay_order_id,
    status: "pending",
  });
  if (!payment) {
    return res.status(400).json({
      message: "Payment not found",
      success: false,
    });
  }
  const isPaymentValid = validatePaymentVerification(
    {
      order_id: razorpay_order_id,
      payment_id: razorpay_payment_id,
    },
    razorpay_signature,
    ConfigDB.RAZORPAY_KEY_SECRET,
  );

  if (!isPaymentValid) {
    payment.status = "failed";
    return res.status(400).json({
      message: "Payment verification failed",
      success: false,
    });
  }

  payment.status = "paid";
  ((payment.razorpay.paymentId = razorpay_payment_id),
    (payment.razorpay.signature = razorpay_signature));

  await payment.save();
  return res.status(200).json({
    message: "Payment done ",
    success: true,
  });
};
