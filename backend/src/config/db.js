import mongoose from "mongoose";
import { ConfigDB } from "./config.js";

let cachedConnection = null;

export const connectToDB = async () => {
  // If already connected (readyState 1), reuse existing connection
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  // If connection is already in progress, wait for it
  if (cachedConnection) {
    return cachedConnection;
  }

  try {
    cachedConnection = mongoose.connect(ConfigDB.MONGO_URI, {
      maxPoolSize: 10, // Serverless-friendly connection pool limit
      serverSelectionTimeoutMS: 5000,
    });

    await cachedConnection;
    console.log("MongoDB connected successfully");
    return mongoose.connection;
  } catch (error) {
    cachedConnection = null;
    console.error("Error in connecting database:", error);
    throw error;
  }
};
