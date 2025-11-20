import { GoogleGenerativeAI } from "@google/generative-ai";
import { GoogleAIFileManager } from "@google/generative-ai/server";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not defined in environment variables");
}

export const genAI = new GoogleGenerativeAI(apiKey);
export const fileManager = new GoogleAIFileManager(apiKey);

export const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
    systemInstruction: "You are the AI engine for Shurokkhito, a platform for verifying digital evidence. You analyze images and text to detect manipulation and provide legal context."
});
