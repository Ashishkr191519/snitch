import wishListModel from "../models/wishlist.model.js";
import productModel from "../models/product.model.js"; // apne product model ki file ka naam/path check kar lena

export const addWishList = async (req, res) => {
  try {
    const { productId } = req.params;
    const user = req.user;

    if (!productId) {
      return res.status(400).json({
        message: "Product id is required",
        success: false,
      });
    }

    const product = await productModel.findById(productId);

    if (!product) {
      return res.status(404).json({
        message: "Product Not Found",
        success: false,
      });
    }

    const wishlist = await wishListModel.findOneAndUpdate(
      { user: user._id },
      { $addToSet: { products: productId } },
      { upsert: true, new: true },
    );

    return res.status(200).json({
      message: "Product added to wishlist",
      success: true,
      wishlist,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Something went wrong",
      success: false,
    });
  }
};
export const getWishList = async (req, res) => {
  try {
    const user = req.user;

    const wishlist = await wishListModel
      .findOne({ user: user._id })
      .populate("products");

    if (!wishlist) {
      return res.status(200).json({
        message: "Wishlist fetched",
        success: true,
        products: [],
      });
    }

    return res.status(200).json({
      message: "Wishlist fetched",
      success: true,
      products: wishlist.products.filter(Boolean),
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Something went wrong",
      success: false,
    });
  }
};
export const deleteWishList = async (req, res) => {
  try {
    const { productId } = req.params;
    const user = req.user;

    const wishlist = await wishListModel.findOneAndUpdate(
      { user: user._id },
      { $pull: { products: productId } },
      { new: true },
    );

    if (!wishlist) {
      return res.status(404).json({
        message: "Wishlist not found",
        success: false,
      });
    }

    return res.status(200).json({
      message: "Product removed from wishlist",
      success: true,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Something went wrong",
      success: false,
    });
  }
};
