import { END, START, StateGraph } from "@langchain/langgraph";
import rl from "readline/promises";
import z from "zod";


const readline = rl.createInterface({
    input:process.stdin,
    output:process.stdout
})

const userInput = await readline.question("Enter your query : ")

const LLMNode = async(state)=>{
    console.log("Inside LLMNode : ",state)
    return {
        messages : [
            ...state.messages,
            {
                role:"assistant",
                content:"Hi from assistant"
            }
        ]
    }
}

const graph = new StateGraph(z.object({messages:z.array(z.any())}))
.addNode("LLMNode",LLMNode)
.addEdge(START,"LLMNode")
.addEdge("LLMNode",END)
.compile()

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
// For creating a cli-agent we need further setups which is covered in Langraph Folder

