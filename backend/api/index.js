import app from "../src/app.js";
import { connectToDB } from "../src/config/db.js";

export default async function handler(req, res) {
  try {
    await connectToDB();
    return app(req, res);
  } catch (error) {
    console.error("Vercel Serverless Invocation Error:", error);
    return res.status(500).json({
      success: false,
      message: "Serverless execution failed",
      error: error.message,
    });
  }
}
