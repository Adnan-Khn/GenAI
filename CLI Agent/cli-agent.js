import { ChatGroq } from "@langchain/groq";
import { tool } from "langchain";
import rl from "readline/promises";
import dotenv from "dotenv";
import * as z from "zod";
import { END, START, StateGraph } from "@langchain/langgraph";

dotenv.config()
const events = [];

const model = new ChatGroq({
  model: "openai/gpt-oss-120b",
  apiKey: process.env.GROQ_API_KEY,
});

const createEventTool = tool(async function ({ date, title, description }) {
  console.log("Creating event");
  events.push({
    date,
    title,
    description,
  })
  return "Event created";
}, {
    name:"createEvent",
    description:"Tool for creating event",
    schema:z.object({
        date:z.string(),
        title:z.string(),
        description:z.string()
    })
});

const getEventTool = tool( async function({}){
    console.log("Retrieving event")
    return events
},{
    name:"getEvent",
    description:"Listing of events",
    schema:z.object({})
})

const readline = rl.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const userInput = await readline.question("Enter your query : ");
/*
const agent = createAgent({
  model,
  tools:[createEventTool,getEventTool]
});
const res = await agent.invoke({
  messages: [
    {
      role: "user",
      content: userInput,
    },
  ],
});
console.log(res.messages)
*/

const ToolNode = (state) => {
  console.log("ToolNode : ", state);
};
const LLMNode = async (state) => {
  console.log("LLMNode : ", state);
  return {
    messages: [
      ...state.messages,
      {
        role: "assistant",
        content: "Hello from Assistant",
      },
    ],
  };
};
const graph = new StateGraph(z.object({ messages: z.array(z.any()) }))
  .addNode("LLMNode",LLMNode)
  .addEdge(START, "LLMNode")
  .addEdge("LLMNode", END)
  .compile();

console.log(
  "Graph : ",
  await graph.invoke({
    messages: [
      {
        role: "user",
        content: userInput,
      },
    ],
  }),
);