import cartModel from "../models/cart.model.js";
import productModel from "../models/product.model.js";
import { stockOfVariant } from "../dao/stock.dao.js";

export const addToCart = async (req, res) => {
  try {
    const { productId, variantId } = req.params;
    const { quantity = 1 } = req.body;

    // 1. Product + Variant check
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

    // 2. User ka cart find karo
    let cart = await cartModel.findOne({
      user: req.user._id,
    });

    // 3. Agar cart nahi hai to create karo
    if (!cart) {
      cart = await cartModel.create({
        user: req.user._id,
      });
    }

    // 4. Variant ka stock nikalo
    const stock = await stockOfVariant(productId, variantId);

    // 5. Check karo same product + same variant cart mein hai ya nahi
    const isProductAlreadyInCart = cart.items.some(
      (item) =>
        item.product.toString() === productId &&
        item.variants?.toString() === variantId,
    );

    // ------------------------------------------------
    // CASE 1: Product already cart mein hai
    // ------------------------------------------------

    if (isProductAlreadyInCart) {
      const cartItem = cart.items.find(
        (item) =>
          item.product.toString() === productId &&
          item.variants?.toString() === variantId,
      );

      const quantityInCart = cartItem.quantity;

      // Existing quantity + new quantity > stock
      if (quantityInCart + quantity > stock) {
        return res.status(400).json({
          message: "Insufficient stock",
          success: false,
        });
      }

      // Quantity update
      cartItem.quantity += quantity;

      await cart.save();

      return res.status(200).json({
        message: "Product quantity updated in cart",
        success: true,
        cart,
      });
    }

    // ------------------------------------------------
    // CASE 2: Product cart mein nahi hai
    // ------------------------------------------------

    // New quantity stock se zyada hai
    if (quantity > stock) {
      return res.status(400).json({
        message: "Insufficient stock",
        success: false,
      });
    }

    // Product ke variant ka price find karo
    const variant = product.variants.find(
      (variant) => variant._id.toString() === variantId,
    );

    // New cart item add karo
    cart.items.push({
      product: productId,
      variants: variantId,
      quantity,
      price: variant.price,
    });

    await cart.save();

    return res.status(201).json({
      message: "Product added to cart",
      success: true,
      cart,
    });
  } catch (error) {
    console.error("Add to cart error:", error);
    console.error("🔥 ADD TO CART ERROR:");

    console.error(error);

    console.error(error.message);

    console.error(error.stack);

    return res.status(500).json({
      message: error.message,
      success: false,
    });
  }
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
