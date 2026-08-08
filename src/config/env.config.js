import dotenv from "dotenv"

dotenv.config()

if (!process.env.PORT) {
    throw new Error("Error: falta la variable de entorno PORT.")
}

if (!process.env.NODE_ENV) {
    throw new Error("Error: falta la variable de entorno NODE_ENV.")
}

export const PORT = process.env.PORT
export const NODE_ENV = process.env.NODE_ENV