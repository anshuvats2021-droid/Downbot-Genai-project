import { ChatOpenAI } from "@langchain/openai";
import { env } from "../../config/env.js";

const model = new ChatOpenAI({
    model: "command-a-plus-05-2026",
    apiKey: env.COHERE_API_KEY,
    configuration: {
        baseURL: "https://api.cohere.com/compatibility/v1",
    },
});

export default model;