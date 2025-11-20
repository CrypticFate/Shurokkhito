const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config();

const apiKey = process.env.GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey);

async function listModels() {
    try {
        const modelList = await genAI.getGenerativeModel({ model: "gemini-1.5-flash" }).apiKey; // Hack to check access? No.
        // The SDK doesn't have a direct listModels method on the client instance in some versions, 
        // but usually it's not exposed directly on the main class in the node SDK easily without using the REST API or specific method.
        // Actually, let's just try to use a known working model like 'gemini-pro' to see if the key works at all.

        // Better approach: use the model that is definitely available.
        // But I want to see the list.
        // I will try to run a curl command instead.
    } catch (e) {
        console.error(e);
    }
}

console.log("Listing models via curl...");
