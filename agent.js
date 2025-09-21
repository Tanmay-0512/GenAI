import { config } from "dotenv";
config();

import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { initializeAgentExecutor } from "langchain/agents"; 
import { SerpAPI } from "@langchain/community/tools/serpapi";

const model = new ChatGoogleGenerativeAI({
  model: "models/gemini-2.5-flash", // Google Gemini model
  maxOutputTokens: 2048,
  temperature: 0.7,
  apiKey: process.env.GOOGLE_API_KEY,
});

const searchTool = new SerpAPI(process.env.SERPAPI_API_KEY, {
  location: "India",
});

const executor = await initializeAgentExecutor(
  [searchTool],
  model,
  "zero-shot-react-description" // 
);

const res = await executor.invoke({
  input: "What is the latest news of ISRO?",
});

console.log("Final output:", res.output);
