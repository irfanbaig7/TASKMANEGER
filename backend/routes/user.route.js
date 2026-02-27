import express from "express"
import { getUser, login, logout, register, updateProfile } from "../controller/user.controller.js"
import { authMiddleware } from "../middleware/auth.middleware.js"
import { upload } from "../config/imagekit.js"

const userRoute = express.Router()

userRoute.post("/register", register)
userRoute.post("/login", login)
userRoute.post("/logout", logout)

// get particular user
userRoute.get("/getUser", authMiddleware ,getUser)

// update profile
userRoute.put("/updateprofile", authMiddleware, upload.single("avatarUrl"), updateProfile)

export default userRoute;