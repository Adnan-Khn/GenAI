import { getApiKey, getSettingsFile, setApiKey } from "./utils/file.util.js"
import { rl } from "./utils/readline.js"
import initGraph from "./graph/graph.js"
async function main(){
    const settings = await getSettingsFile()
    //console.log(settings)
    if(!settings.apiKey){
        const apiKey = await rl.question("Enter your API Key : ")
        await setApiKey(apiKey)
        //rl.close()
    }
    const apiKey = await getApiKey()
    //console.log(apiKey)
    await initGraph()
    rl.close()
}


export default main