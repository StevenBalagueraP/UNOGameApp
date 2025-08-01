import { Router } from "express";
import { logoutController} from "../controllers/user-controller.js";
import { makeCreateUserController, makeLoginUserController, makeGetUserProfileController } from '../controllers/user-controller.js';
import { makeCreateUserLogic, makeLoginUserLogic, makeGetUserByIdLogic } from '../../domain/logic/user-logic.js';
import { createUserDB, getUserByEmailDB, getUserByIdDB, getUserByUserNameDB } from '../../infrastructure/services/user-db-service.js';
import { authenticateToken } from "../middlewares/auth-middleware.js";

const userRoutes = Router();

const createUserLogic = makeCreateUserLogic({ createUserDB, getUserByEmailDB });
const loginUserLogic = makeLoginUserLogic({ getUserByUserNameDB });
const getUserByIdLogic = makeGetUserByIdLogic({ getUserByIdDB });

const createUserController = makeCreateUserController({ createUserLogic });
const loginUserController = makeLoginUserController({ loginUserLogic });
const getUserProfileController = makeGetUserProfileController({ getUserByIdLogic });

userRoutes.post("/user", createUserController);
userRoutes.post("/user/login", loginUserController);
userRoutes.post('/user/logout', authenticateToken, logoutController);
userRoutes.get("/user/profile", authenticateToken, getUserProfileController);

export default userRoutes; 