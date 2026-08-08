import fs from "fs/promises"
import path from "path"
import { fileURLToPath } from "url"

const __filename = fileURLToPath(import.meta.url)

const __dirname = path.dirname(__filename)

class ServiceManager {

    constructor() {

        this.path = path.join(__dirname, "../data/services.json")

    }

    async readServices() {

        try {

            const data = await fs.readFile(this.path, "utf-8")

            return JSON.parse(data)

        } catch (error) {

            return []

        }

    }

    async saveServices(services) {

        await fs.writeFile(
            this.path,
            JSON.stringify(services, null, 2)
        )
    }

    async getServices() {

        return await this.readServices()

    }

    async getServiceById(id) {

    const services = await this.readServices()

    const service = services.find(service => service.id === id)

    return service || null

}

async addService(serviceData) {

    const requiredFields = [
        "name",
        "description",
        "duration",
        "price",
        "category",
        "available"
    ]

    const isValid = requiredFields.every(field =>
        serviceData[field] !== undefined &&
        serviceData[field] !== null &&
        serviceData[field] !== ""
    )

    if (!isValid) {
        throw new Error("El servicio está incompleto")
    }

    const services = await this.readServices()

    const newId = services.length > 0
        ? Math.max(...services.map(service => service.id)) + 1
        : 1

    const newService = {
    ...serviceData,
    id: newId
}

    services.push(newService)

    await this.saveServices(services)

    return newService

}

async updateService(id, updatedData) {

    const services = await this.readServices()

    const serviceIndex = services.findIndex(service => service.id === id)

    if (serviceIndex === -1) {
        return null
    }

    const updatedService = {
        ...services[serviceIndex],
        ...updatedData,
        id: services[serviceIndex].id
    }

    services[serviceIndex] = updatedService

    await this.saveServices(services)

    return updatedService

}

async deleteService(id) {

    const services = await this.readServices()

    const serviceIndex = services.findIndex(service => service.id === id)

    if (serviceIndex === -1) {
        return null
    }

    const deletedService = services.splice(serviceIndex, 1)[0]

    await this.saveServices(services)

    return deletedService

}

}

export default ServiceManager