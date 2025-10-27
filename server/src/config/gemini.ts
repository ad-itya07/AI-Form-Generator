// src/config/gemini.ts
import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  throw new Error("GEMINI_API_KEY is not defined in your .env file");
}

const genAI = new GoogleGenerativeAI(apiKey);

// --- THIS IS THE FIX ---
// Use the exact model name from your list
export const generativeModel = genAI.getGenerativeModel({
  model: "models/gemini-2.5-flash",
});
// ----------------------
