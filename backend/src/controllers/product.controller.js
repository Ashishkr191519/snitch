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
      message: product,
    });
  } catch (error) {
    console.error("Create Product Error:", error);
    return res.status(500).json({
      message: "Error uploading new product",

      error: error.message,
    });
  }
};
