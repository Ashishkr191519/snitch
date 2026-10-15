import cartModel from "../models/cart.model.js";
import mongoose from "mongoose";

export const getCartDetails = async (userId) => {
  let cart = await cartModel.aggregate([
    {
      $match: {
        user: new mongoose.Types.ObjectId(userId),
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
              {
                $ifNull: [
                  "$items.product.variants.price.amount",
                  { $ifNull: ["$items.price.amount", "$items.product.price.amount"] },
                ],
              },
            ],
          },
          currency: {
            $ifNull: [
              "$items.product.variants.price.currency",
              { $ifNull: ["$items.price.currency", { $ifNull: ["$items.product.price.currency", "INR"] }] },
            ],
          },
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
  return cart[0];
};