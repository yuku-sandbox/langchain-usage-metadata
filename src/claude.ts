import { ChatVertexAI } from "@langchain/google-vertexai";
import {} from "@langchain/google-vertexai/utils";
import prompt from "./prompt.txt";
import { HumanMessage, SystemMessage } from "langchain";
import { ChatAnthropic } from "@langchain/anthropic";
import AnthropicVertex from "@anthropic-ai/vertex-sdk";

const model = new ChatAnthropic({
  model: "claude-sonnet-4-5@20250929",
  createClient() {
    return new AnthropicVertex({
      projectId: process.env.VERTEX_PROJECT_ID,
      region: "global",
    });
  },
});

const response = await model.invoke(
  [
    new SystemMessage({
      content: [
        {
          type: "text",
          text: prompt,
          cache_control: { type: "ephemeral" },
        },
      ],
    }),
    new HumanMessage("Hi, it's a nice day today"),
  ],
  {
    runName: "Run with cache",
  }
);

console.log(response.usage_metadata);
