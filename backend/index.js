import express from "express"
import { connectDB } from "./config/db.js"
import { ENV } from "./config/env.js"
import userRoute from "./routes/user.route.js"
import cookieParser from "cookie-parser"

const app = express()

app.use(express.json())
app.use(cookieParser())

app.get("/", (req, res) => {
    res.send("HElllo this is a taskManeger project")
})

app.use("/api/auth", userRoute)

app.listen(ENV.PORT, () => {
    console.log("Server is running successfully..");
    connectDB();
})
