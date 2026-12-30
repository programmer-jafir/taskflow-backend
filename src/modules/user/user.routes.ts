import { Router } from "express";
import * as userConrtroller from "./user.controller"
import { validateRequest } from "../../middlewares/validateRequest";
import { createUserSchema, updateUserSchema } from "./user.validation";

export const userRoutes = Router()

userRoutes.post("/", validateRequest(createUserSchema), userConrtroller.createUser)
userRoutes.get("/", userConrtroller.getAllUsers)
userRoutes.get("/:id", userConrtroller.getUserById)
userRoutes.patch("/:id", validateRequest(updateUserSchema), userConrtroller.updateUsers)
userRoutes.delete("/:id", userConrtroller.deleteUsers)