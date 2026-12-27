import { Router } from "express";
import * as userConrtroller from "./user.controller"

export const userRoutes = Router()

userRoutes.post("/", userConrtroller.createUser)
userRoutes.get("/", userConrtroller.getAllUsers)
userRoutes.get("/:id", userConrtroller.getUserById)