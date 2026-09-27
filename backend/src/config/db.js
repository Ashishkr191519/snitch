import mongoose from "mongoose";
import { ConfigDB } from "./config.js";
export const connectToDB = async () => {
  try {
    await mongoose.connect(ConfigDB.MONGO_URI);
    console.log("MongDB connected")
  } catch (error) {
    console.log("Error in connecting database", error);
  }
};
