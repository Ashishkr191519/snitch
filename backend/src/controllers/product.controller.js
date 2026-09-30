import productModel from "../models/product.model.js";
import { uploadFile } from "../services/storage.service.js";

export const createProduct = async (req, res) => {
  let { title, description, priceAmount, priceCurrancy } = req.body;
  const seller = req.user;

  try {
    const images = await Promise.all(
      req.files.map(async (file) => {
        const result = await uploadFile({
          buffer: file.buffer,
          fileName: file.originalname,
        });
        return {
          url: result.url,
          alt: file.originalname,
        };
      }),
    );

    const product = await productModel.create({
      title,
      description,
      price: {
        amount: priceAmount,
        currency: priceCurrancy || "INR",
      },
      images,
      seller: seller._id,
    });
    res.status(201).json({
      message: "Product created successfully",
      product,
    });
  } catch (error) {
    console.error("Create Product Error:", error);
    return res.status(500).json({
      message: "Error uploading new product",

      error: error.message,
    });
  }
};
export const getSellerProducts = async (req, res) => {
  const seller = req.user;

  const products = await productModel.find({ seller: seller._id });

  res.status(200).json({
    message: "Product Fetched Successfully",
    success: true,
    products,
  });
};
export const getAllProduct = async (req, res) => {
  const products = await productModel.find();
  return res.status(200).json({
    message: "Product fetched successfully",
    success: true,
    products,
  });
};
export const getSpecificProductDetails = async (req, res) => {
  try {
    const { productId } = req.params;

    const specificProduct = await productModel.findById(productId);

    if (!specificProduct) {
      return res.status(404).json({
        message: "No Product Available",
        success: false,
      });
    }

    return res.status(200).json({
      message: "Specific product detail fetched successfully",
      success: true,
      specificProduct,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch product details",
      success: false,
      error: error.message,
    });
  }
};
