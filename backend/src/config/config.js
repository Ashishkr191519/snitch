import dotenv from "dotenv";

dotenv.config();

if (!process.env.MONGO_URI) {
  throw new Error("Mongo URI is not found in enviornment variable");
}

if (!process.env.JWT_SECRET) {
  throw new Error("JWT Secret URI is not found in enviornment variable");
}

if (!process.env.GOOGLE_CLIENT_ID) {
  throw new Error("Google client ID is not found in enviornment variable");
}

if (!process.env.GOOGLE_CLIENT_SECRET) {
  throw new Error(
    "Google client secret URI is not found in enviornment variable",
  );
}

if (!process.env.GOOGLE_REFRESH_TOKEN) {
  throw new Error(
    "Google refresh Token URI is not found in enviornment variable",
  );
}

if (!process.env.GOOGLE_USER) {
  throw new Error("Google user is not found in enviornment variable");
}
if (!process.env.IMAGE_KIT_PRIVATE_KEY) {
  throw new Error("Image kit private key is not found in enviornment variable");
}
if (!process.env.RAZORPAY_KEY_ID) {
  throw new Error("Razorpay key Id is not found in the enviornment variable");
}
if (!process.env.RAZORPAY_KEY_SECRET) {
  throw new Error("Razorpay Secret is not found in the enviornment variable");
}

export const ConfigDB = {
  MONGO_URI: process.env.MONGO_URI,
  JWT_SECRET: process.env.JWT_SECRET,
  GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
  GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET,
  GOOGLE_REFRESH_TOKEN: process.env.GOOGLE_REFRESH_TOKEN,
  GOOGLE_USER: process.env.GOOGLE_USER,
  IMAGE_KIT_PRIVATE_KEY: process.env.IMAGE_KIT_PRIVATE_KEY,
  RAZORPAY_KEY_ID: process.env.RAZORPAY_KEY_ID,
  RAZORPAY_KEY_SECRET: process.env.RAZORPAY_KEY_SECRET,
};
