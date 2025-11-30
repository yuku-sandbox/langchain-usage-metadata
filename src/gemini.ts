import { ChatVertexAI } from "@langchain/google-vertexai";
import {} from "@langchain/google-vertexai/utils";
import prompt from "./prompt.txt";
import { HumanMessage, SystemMessage } from "langchain";
import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI({
  vertexai: true,
  project: process.env.VERTEX_PROJECT_ID,
  location: "global",
  httpOptions: {
    apiVersion: "v1",
  },
});

const cache = await client.caches.create({
  model: "gemini-2.5-flash",
  config: {
    systemInstruction: prompt,
    ttl: "300s",
  },
});

console.log("Cache created:", cache.name);

const model = new ChatVertexAI({
  model: "gemini-2.5-flash",
  location: "global",
  authOptions: {
    projectId: process.env.VERTEX_PROJECT_ID,
  },
});

const response = await model.invoke(
  [new HumanMessage("Hi, it's a nice day today")],
  {
    runName: "Run with cache",
    cachedContent: cache.name,
  }
);

console.log(response.usage_metadata);
