import express from "express"
import { connectDB } from "./config/db.js"
import { ENV } from "./config/env.js"

const app = express()

app.get("/", (req, res) => {
    res.send("HElllo this is a taskManeger project")
})

app.listen(ENV.PORT, () => {
    console.log("Server is running successfully..");
    connectDB();
})
