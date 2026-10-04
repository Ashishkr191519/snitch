import mongoose from "mongoose";

const priceSchema = new mongoose.Schema(
  {
    amount: {
      type: Number,
      required: true,
    },
    currency: {
      type: String,
      enum: ["USD", "EUR", "GBP", "JPY", "CAD","INR"],
      default: "INR",
      required: true,
    },
  },
  { _id: false, _versionKey: false },
);

export default priceSchema;