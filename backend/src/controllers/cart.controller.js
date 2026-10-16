import cartModel from "../models/cart.model.js";
import productModel from "../models/product.model.js";
import { stockOfVariant } from "../dao/stock.dao.js";
import { createOrders } from "../services/payement.service.js";
import { getCartDetails } from "../dao/cart.dao.js";
import paymentModel from "../models/payment.model.js";
import userModel from "../models/user.model.js";
import { validatePaymentVerification } from "razorpay/dist/utils/razorpay-utils.js";
import { ConfigDB } from "../config/config.js";

export const addToCart = async (req, res) => {
  try {
    const { productId, variantId } = req.params;
    const { quantity = 1 } = req.body;

    const userId = req.user._id;

    const product = await productModel
      .findOne({
        _id: productId,
        "variants._id": variantId,
      })
      .select("price variants");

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
      const existingItem = cart.items.find(
        (item) =>
          item.product.toString() === productId &&
          item.variants?.toString() === variantId,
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
  } catch (error) {
    console.error("Add to cart error:", error);
    return res.status(500).json({
      message: "Internal server error",
      success: false,
      error: error.message,
    });
  }
};
export const getCart = async (req, res) => {
  try {
    const user = req.user;
    let cart = await getCartDetails(user._id);
    if (!cart) {
      let existing = await cartModel.findOne({ user: user._id });
      if (!existing) {
        existing = await cartModel.create({ user: user._id, items: [] });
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
      error: error.message,
    });
  }
};
export const incrementQuantity = async (req, res) => {
  try {
    const { productId, variantId } = req.params;

    const product = await productModel.findOne({
      _id: productId,
      "variants._id": variantId,
    });

    if (!product) {
      return res.status(404).json({
        message: "Product or variant not found",
        success: false,
      });
    }
    const cart = await cartModel.findOne({ user: req.user._id });
    if (!cart) {
      return res.status(404).json({
        message: "Cart not found",
        success: false,
      });
    }
    const cartItem = cart.items.find(
      (item) =>
        item.product.toString() === productId &&
        item.variants?.toString() === variantId,
    );

    if (!cartItem) {
      return res.status(404).json({
        message: "Item not found in cart",
        success: false,
      });
    }

    const itemQuantityInCart = cartItem.quantity || 0;
    const stock = await stockOfVariant(productId, variantId);

    if (itemQuantityInCart + 1 > stock) {
      return res.status(400).json({
        message: "There is not enough product in stock",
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
      message: "Cart item increased successfully",
      success: true,
    });
  } catch (error) {
    console.error("Increment quantity error:", error);
    return res.status(500).json({
      message: "Failed to increment cart quantity",
      success: false,
      error: error.message,
    });
  }
};
export const decrementQuantity = async (req, res) => {
  try {
    const { productId, variantId } = req.params;

    const product = await productModel.findOne({
      _id: productId,
      "variants._id": variantId,
    });

    if (!product) {
      return res.status(404).json({
        message: "Product or variant not found",
        success: false,
      });
    }
    const cart = await cartModel.findOne({ user: req.user._id });
    if (!cart) {
      return res.status(404).json({
        message: "Cart not found",
        success: false,
      });
    }
    const cartItem = cart.items.find(
      (item) =>
        item.product.toString() === productId &&
        item.variants?.toString() === variantId,
    );

    if (!cartItem) {
      return res.status(404).json({
        message: "Item not found in cart",
        success: false,
      });
    }

    const itemQuantityInCart = cartItem.quantity || 0;

    if (itemQuantityInCart <= 1) {
      return res.status(400).json({
        message: "Quantity cannot be reduced below 1",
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
      message: "Cart item decreased successfully",
      success: true,
    });
  } catch (error) {
    console.error("Decrement quantity error:", error);
    return res.status(500).json({
      message: "Failed to decrement cart quantity",
      success: false,
      error: error.message,
    });
  }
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
  try {
    const user = req.user;
    const { shippingAddress } = req.body;

    const cart = await getCartDetails(user._id);

    if (!cart || !cart.items || cart.items.length === 0) {
      return res.status(400).json({
        message: "Cart is Empty",
        success: false,
      });
    }

    // Google login user ke DB me agar phone number nahi hai, toh auto-update karein
        if (shippingAddress) {
      await userModel.findByIdAndUpdate(user._id, {
        ...(shippingAddress.phone && { contact: shippingAddress.phone }),
        address: {
          street: shippingAddress.street || "",
          city: shippingAddress.city || "",
          state: shippingAddress.state || "",
          pincode: shippingAddress.pincode || "",
        },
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
      shippingAddress: shippingAddress || {},
      orderStatus: "placed",
      orderItems: cart.items.map((item) => ({
        title: item.product?.title || "Product",
        productId: item.product?._id,
        variantId: item.variants?._id || item.variants,
        quantity: item.quantity,
        images: item.product?.variants?.images || item.product?.images || [],
        description: item.product?.description || "",
        price: {
          amount: item.product?.variants?.price?.amount || item.product?.price?.amount || 0,
          currency:
            item.product?.variants?.price?.currency || item.product?.price?.currency || "INR",
        },
      })),
    });

    return res.status(200).json({
      message: "Order created Successfully",
      success: true,
      order,
    });
  } catch (error) {
    console.error("Create cart order error:", error);
    return res.status(500).json({
      message: "Failed to create order",
      success: false,
      error: error.message,
    });
  }
};
export const verifyCartOrder = async (req, res) => {
  try {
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
      await payment.save();
      return res.status(400).json({
        message: "Payment verification failed",
        success: false,
      });
    }

    payment.status = "paid";
    payment.razorpay.paymentId = razorpay_payment_id;
    payment.razorpay.signature = razorpay_signature;
    await payment.save();

    // 1. Deduct stock for all ordered variant items
    if (payment.orderItems && payment.orderItems.length > 0) {
      for (const item of payment.orderItems) {
        if (item.productId && item.variantId) {
          await productModel.updateOne(
            {
              _id: item.productId,
              "variants._id": item.variantId,
            },
            {
              $inc: { "variants.$.stock": -Number(item.quantity || 1) },
            },
          );
        }
      }
    }

    // 2. Empty the user's cart in database
    await cartModel.findOneAndUpdate(
      { user: payment.user },
      { $set: { items: [] } },
    );

    return res.status(200).json({
      message: "Payment done and order placed successfully",
      success: true,
    });
  } catch (error) {
    console.error("Verify cart order error:", error);
    return res.status(500).json({
      message: "Payment verification error",
      success: false,
      error: error.message,
    });
  }
};
// Customer ke saare placed orders fetch karne ke liye
export const getMyOrders = async (req, res) => {
  try {
    const userId = req.user._id;
    const orders = await paymentModel
      .find({ user: userId, status: "paid" })
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      orders,
    });
  } catch (error) {
    console.error("Get my orders error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch orders",
      error: error.message,
    });
  }
};
// Seller ke products ke orders fetch karne ke liye
export const getSellerOrders = async (req, res) => {
  try {
    const sellerId = req.user._id;

    // Seller ke saare products find karein
    const sellerProducts = await productModel.find({ seller: sellerId }).select("_id");
    const productIds = sellerProducts.map((p) => p._id);
    const productIdStrings = productIds.map((p) => p.toString());
    const allMatchingIds = [...productIds, ...productIdStrings];

    // Paid ya placed orders jisme seller ke products hain
    const orders = await paymentModel
      .find({
        $or: [
          { status: "paid" },
          { orderStatus: { $in: ["placed", "processing", "shipped", "delivered"] } },
        ],
        "orderItems.productId": { $in: allMatchingIds },
      })
      .populate("user", "fullname email contact")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      orders,
    });
  } catch (error) {
    console.error("Get seller orders error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch seller orders",
      error: error.message,
    });
  }
};
// Seller ya Admin dwara order status change karne ke liye
export const updateOrderStatus = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { orderStatus } = req.body;

    const validStatuses = ["placed", "processing", "shipped", "delivered", "cancelled"];
    if (!validStatuses.includes(orderStatus)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status value",
      });
    }

    const order = await paymentModel.findByIdAndUpdate(
      orderId,
      { orderStatus },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Order status updated successfully",
      order,
    });
  } catch (error) {
    console.error("Update order status error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to update order status",
      error: error.message,
    });
  }
};
