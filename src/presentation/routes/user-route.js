import { Router } from "express";
import { createUserController, loginUserController, logoutController } from "../controllers/user-controller.js";
import { authenticateToken } from "../middlewares/auth-middleware.js";

const userRoutes = Router();
userRoutes.post("/user", createUserController);
userRoutes.post("/user/login", loginUserController);
userRoutes.post('/user/logout', authenticateToken, logoutController);

export default userRoutes; 