import mongoose from "mongoose";
import { ConfigDB } from "./config.js";
export const connectToDB = async () => {
  try {
    await mongoose.connect(ConfigDB.MONGO_URI);
    console.log("MongoDB connected");
  } catch (error) {
    console.error("Error in connecting database", error);
    throw error;
  }
};
