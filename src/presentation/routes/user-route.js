import { Router } from "express";
import { makeCreateUserController, makeLoginUserController, makeGetUserProfileController, makeLogoutController } from '../controllers/user-controller.js';
import { makeCreateUserLogic, makeLoginUserLogic, makeGetUserByIdLogic, makeLogOutUserLogic } from '../../domain/logic/user-logic.js';
import { createUserDB, getUserByEmailDB, getUserByIdDB, getUserByUserNameDB } from '../../infrastructure/services/user-db-service.js';
import { authenticateToken } from "../middlewares/auth-middleware.js";
import { addTokenToBlacklist } from '../../infrastructure/services/token-blacklist.js';

const userRoutes = Router();

const createUserLogic = makeCreateUserLogic({ createUserDB, getUserByEmailDB });
const loginUserLogic = makeLoginUserLogic({ getUserByUserNameDB });
const getUserByIdLogic = makeGetUserByIdLogic({ getUserByIdDB });
const logoutUserLogic = makeLogOutUserLogic({ addTokenToBlacklist});

const createUserController = makeCreateUserController({ createUserLogic });
const loginUserController = makeLoginUserController({ loginUserLogic });
const getUserProfileController = makeGetUserProfileController({ getUserByIdLogic });
const logOutController = makeLogoutController({ logoutUserLogic });

userRoutes.post("/user", createUserController);
userRoutes.post("/user/login", loginUserController);
userRoutes.post('/user/logout', authenticateToken, logOutController);
userRoutes.get("/user/profile", authenticateToken, getUserProfileController);

export default userRoutes; 