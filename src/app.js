import "./config/env.config.js"
import ServiceManager from "./managers/ServiceManager.js"

const manager = new ServiceManager()

const deletedService = await manager.deleteService(1)

console.log(deletedService)