// Load environment variables from .env file
import { config } from "dotenv";
config();

// Import required classes from LangChain
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { PromptTemplate } from "@langchain/core/prompts";
import { StringOutputParser } from "@langchain/core/output_parsers";

// 1. Setup the model
const model = new ChatGoogleGenerativeAI({
  model: "models/gemini-2.5-flash", // Google Gemini model
  maxOutputTokens: 2048, // maximum tokens in output
  temperature: 0.7, // controls randomness (0 = deterministic)
  apiKey: process.env.GOOGLE_API_KEY, // load API key from .env
});

// 2. Create a prompt template
// The {question} will be replaced dynamically
const prompt = PromptTemplate.fromTemplate(
  "You are a helpful assistant. Answer the question: {question}"
);

// 3. Create an output parser
// This converts the response into a plain string
const outputParser = new StringOutputParser();

// 4. Build the chain using LCEL (LangChain Expression Language)
// prompt → model → outputParser
const chain = prompt.pipe(model).pipe(outputParser);

// 5. Run the chain with an input question
const response = await chain.invoke({
  question: "What is the future of AI in healthcare?",
});

// 6. Print the response directly (since outputParser gives plain text)
console.log("Response from LLM:", response);
