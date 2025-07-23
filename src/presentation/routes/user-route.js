import { Router } from "express";
import { createUserController, loginUserController } from "../controllers/user-controller.js";

const userRoutes = Router();
userRoutes.post("/user", createUserController);
userRoutes.post("/user/login", loginUserController);

export default userRoutes; 