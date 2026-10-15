import productModel from "../models/product.model.js";
import { uploadFile } from "../services/storage.service.js";

export const createProduct = async (req, res) => {
  let {
    title,
    description,
    priceAmount,
    priceCurrancy,
    priceCurrency,
    currency,
    category,
    size,
    stock,
  } = req.body;
  const seller = req.user;
  const finalCurrency = priceCurrency || priceCurrancy || currency || "INR";

  try {
    // 1. Strict Variant Validation: Size & Stock are MANDATORY
    if (!size || !size.trim()) {
      return res.status(400).json({
        message: "Size is mandatory! Every product must have at least one variant.",
        success: false,
      });
    }

    if (!stock || Number(stock) < 1) {
      return res.status(400).json({
        message: "Stock is mandatory and must be at least 1 unit.",
        success: false,
      });
    }

    const files = req.files || [];
    const images = await Promise.all(
      files.map(async (file) => {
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

    // Initial Variant Creation (Mandatory)
    const initialVariant = {
      images: images.map((img) => ({ url: img.url })),
      stock: Number(stock),
      attributes: {
        Size: size.trim(),
      },
      price: {
        amount: Number(priceAmount),
        currency: finalCurrency,
      },
    };

    const product = await productModel.create({
      title,
      description,
      category,
      price: {
        amount: Number(priceAmount),
        currency: finalCurrency,
      },
      images,
      seller: seller._id,
      variants: [initialVariant],
    });

    res.status(201).json({
      message: "Product created successfully with mandatory variant",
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
  try {
    const seller = req.user;
    const products = await productModel.find({ seller: seller._id });

    return res.status(200).json({
      message: "Product Fetched Successfully",
      success: true,
      products,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch seller products",
      success: false,
      error: error.message,
    });
  }
};

export const getAllProduct = async (req, res) => {
  try {
    const products = await productModel.find();
    return res.status(200).json({
      message: "Product fetched successfully",
      success: true,
      products,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch products",
      success: false,
      error: error.message,
    });
  }
};

export const sellerSpecificProductDetails = async (req, res) => {
  try {
    const { productId } = req.params;
    const specificSellerProduct = await productModel.findById(productId);
    if (!specificSellerProduct) {
      return res.status(404).json({
        message: "No Product Available",
        success: false,
      });
    }
    return res.status(200).json({
      message: "Specific product detail fetched successfully",
      success: true,
      specificSellerProduct,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch product details",
      success: false,
      error: error.message,
    });
  }
};

export const addProductVariant = async (req, res) => {
  try {
    const { productId } = req.params;

    const product = await productModel.findOne({
      _id: productId,
      seller: req.user._id,
    });

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
        success: false,
      });
    }

    const files = req.files || [];

    // Maximum 7 images for one variant
    if (files.length > 7) {
      return res.status(400).json({
        message: "Maximum 7 images are allowed for a variant",
        success: false,
      });
    }

    // Upload images
    const uploadedImages = await Promise.all(
      files.map(async (file) => {
        const result = await uploadFile({
          buffer: file.buffer,
          fileName: file.originalname,
        });

        return {
          url: result.url,
        };
      }),
    );

    const priceAmount = req.body.priceAmount;
    const currency = req.body.currency || "INR";
    const stock = req.body.stock;

    let attributes = {};

    try {
      attributes = JSON.parse(req.body.attributes || "{}");
    } catch (error) {
      return res.status(400).json({
        message: "Invalid attributes format",
        success: false,
      });
    }

    // Add variant
    product.variants.push({
      images: uploadedImages,
      price: {
        amount: priceAmount,
        currency,
      },
      stock,
      attributes,
    });

    await product.save();

    return res.status(200).json({
      message: "Product variant added successfully",
      success: true,
      product,
    });
  } catch (error) {
    console.error("Add Variant Error:", error);

    return res.status(500).json({
      message: "Failed to add product variant",
      success: false,
      error: error.message,
    });
  }
};

export const getSpecificProductDetails = async (req, res) => {
  try {
    const { productId } = req.params;

    const specificProduct = await productModel.findById(productId);

    if (!specificProduct) {
      return res.status(404).json({
        message: "No product found with this id",
        success: false,
      });
    }

    return res.status(200).json({
      message: "Specific product details fetched successfully",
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
