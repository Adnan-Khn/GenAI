import {StateGraph,START,END} from "@langchain/langgraph"
import * as z from "zod";
import { LLMNode } from "./node.js";
import { rl } from "../utils/readline.js";
import {HumanMessage} from "langchain";


const stateFormat = z.object({
    messages:z.array(z.any())
})

const graph = new StateGraph(stateFormat)
.addNode("LLMNode",LLMNode)
.addEdge(START,"LLMNode")
.addEdge("LLMNode",END)
.compile()

const initGraph = async() =>{
    
    while(true){
        const userInput = await rl.question("[User] : ")
        
        const response = await graph.invoke({
            messages : [
                new HumanMessage(userInput)
            ]
        })
        console.log("[AI] : ", response)
    }
}
export default initGraph
