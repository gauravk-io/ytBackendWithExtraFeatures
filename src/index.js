import dotenv from "dotenv";
import connectDB from "./db/index.js";
import app from "./app.js";

dotenv.config();

(async () => {
  try {
    await connectDB();
    app.on("error", (error) => {
      console.log("ERROR: ", error);
      throw error;
    });
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
      console.log(`server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("server startup failed:", error.message);
    process.exit(1);
  }
})();

/*

import express from "express";
const app = express();
import { DB_NAME } from "./constants.js";


(async () => {
  try {
    await mongoose.connect(`${process.env.MONGO_URI}/${DB_NAME}`);
    app.on("error", (error) => {
      console.log("ERROR: ", error);
      throw error;
    });
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
      console.log(`server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("server startup failed:", error.message);
    process.exit(1);
  }
})();

*/
