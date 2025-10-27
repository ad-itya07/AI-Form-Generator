// src/config/db.ts
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI;
    if (!mongoUri) {
      throw new Error("MONGO_URI is not defined in your .env file");
    }

    await mongoose.connect(mongoUri);
    console.log("[database]: MongoDB connected successfully.");
  } catch (err) {
    console.error("[database]: Connection error:", (err as Error).message);
    // Exit process with failure
    process.exit(1);
  }
};

export default connectDB;
