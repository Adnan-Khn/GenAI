import { ChatGroq } from "@langchain/groq";
import dotenv from "dotenv";
import rl from "readline/promises";
import { StateGraph, START, END } from "@langchain/langgraph";
import { tool } from "langchain";
import * as z from "zod";
dotenv.config();

const events = [];

const model = new ChatGroq({
  model: "openai/gpt-oss-120b",
  apiKey: process.env.GROQ_API_KEY,
});

const readline = rl.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const createEventTool = tool(
  async function ({ date, title, description }) {
    console.log("Creating event");
    events.push({
      date,
      title,
      description,
    });
    return "Event created";
  },
  {
    name: "createEvent",
    description: "Tool for creating event",
    schema: z.object({
      date: z.string(),
      title: z.string(),
      description: z.string(),
    }),
  },
);

const getEventTool = tool(
  async function ({}) {
    console.log("Retrieving event");
    return events;
  },
  {
    name: "getEvent",
    description: "Listing of events",
    schema: z.object({}),
  },
);
/* 
const agent = createAgent({
    model,
    tools:[createEventTool,getEventTool]
})

while(true){
    const userInput = await readline.question("Enter your query : ")

    const stream = await agent.stream({
        messages : [
            {
            role:"user",
            content : userInput
            }
        ]
    },{
        streamMode:"messages"
    })

    for await(let [chunk,metadata] of stream){
        process.stdout.write(chunk.content)
    }
    process.stdout.write("\n")
}
*/

