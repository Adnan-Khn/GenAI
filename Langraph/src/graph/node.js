import { ChatGroq } from "@langchain/groq";
import { getApiKey } from "../utils/file.util.js";
import { AIMessage } from "langchain";
import { upsertFiles,readFiles,listFiles } from "../ai/tools/file.tool.js";
import * as fileTools from "../ai/tools/file.tool.js"

export async function LLMNode(state) {
  const model = new ChatGroq({
    model: "openai/gpt-oss-120b",
    apiKey: await getApiKey(),
  });

  const modelWithTool = model.bindTools([upsertFiles,readFiles,listFiles]);
  const stream = await modelWithTool.stream(state.messages);

  process.stdout.write("[AI] : ");

  let aiMessage = null;
  for await (const chunk of stream) {
    process.stdout.write(chunk.text);
    if (!aiMessage) aiMessage = chunk;
    else aiMessage = aiMessage.concat(chunk);
    //aiMessage += chunk.text
  }

  process.stdout.write("\n");

  return {
    messages: [...state.messages, aiMessage],
  };
}

export async function ToolNode(state) {
  const messages = state.messages;
  const lastMessage = state.messages[state.messages.length - 1];
  const toolCalls = lastMessage.tool_calls;

  const tools = await Promise.all(
    toolCalls.map(async (toolCall) => {
      /*
        toolCalls:[
        {
        name:upsertFilesTool,
        args:{
        files:[
        {
        path:"/index.html",
        content:"<html></html>"
        }
        ]},
        id:"eifoef20bjj02n02n-sfn2",
        type:"Tool_call"
        }
        ]
        */
      /*
       fileTools:{
       upsertFilesTool:Tool
       }
       */
      return await fileTools[toolCall.name].invoke(toolCall);

      /* tools : [
      ToolMessage()
      ] */
    }),
  );
  return {
    messages: [
        ...state.messages,
        ...tools
    ],
  };
}
