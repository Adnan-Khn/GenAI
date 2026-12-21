import fs from "fs/promises"
import { CONFIG_DIR } from "./constant.js"
import path from "path"
import { set } from "zod"

export const getSettingsFile = async()=>{
    try {
        await fs.access(CONFIG_DIR)
    } catch (error) {
        await fs.mkdir(CONFIG_DIR,{recursive:true})
    }

    const settingsFilePath = path.join(CONFIG_DIR,".settings.json")

    try{
        await fs.access(settingsFilePath)
        const content = await fs.readFile(settingsFilePath,"utf-8")
        return JSON.parse(content)
    }catch(err){
        await fs.writeFile(settingsFilePath,JSON.stringify({}))
        return {}
    }
}

export async function setApiKey(apiKey){
    const settingsFilePath = path.join(CONFIG_DIR,".settings.json")

    const settingsContent = await getSettingsFile()

    await fs.writeFile(settingsFilePath,JSON.stringify({
        ...settingsContent,
        apiKey
    }))
}

export const getApiKey = async()=>{
    const settings = await getSettingsFile()
    return settings.apiKey||null
}