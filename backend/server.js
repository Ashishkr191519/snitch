import app from "./src/app.js";
import { configDotenv } from "dotenv";
import { connectToDB } from "./src/config/db.js";
configDotenv();

const startServer = async () => {
  try {
    await connectToDB();
    app.listen(process.env.PORT, () => {
      console.log(`server is runing on ${process.env.PORT}`);
    });
  } catch (error) {
    console.log("Error is server starting",error)
  }
};

startServer();