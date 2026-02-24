import { configDotenv } from "dotenv";
configDotenv({ quiet: true })

export const ENV = {
    PORT:process.env.PORT,
    MONGODB_URI:process.env.MONGODB_URI
} 