import mongoose from "mongoose";
import { ENV } from "./env.js";

export const connectDB = async () => {
    try {
        await mongoose.connect(ENV.MONGODB_URI)
        console.log("Mongo db connected successfully..");        
    } catch (error) {
        console.log("Mongo-DB connection Error..", error.message);
    }
}

