import { addTokenToBlacklist } from '../../infrastructure/services/token-blacklist.js';

export function makeCreateUserController({ createUserLogic }) {
    return async function createUserController(req, res, next) {
        try {
            await createUserLogic(req.body);
            res.status(201).json("User Registered Successfully");
        } catch (error) {
            next(error); 
        }
    }
}

export function makeLoginUserController({ loginUserLogic }) {
    return async function loginUserController(req, res, next) {
        try {
            const token = await loginUserLogic(req.body);
            res.status(200).json(token);
        } catch (error) {
            next(error); 
        }
    }
}

export async function logoutController(req, res) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
  
    if (!token) {
      return res.status(400).json({ message: 'Token required for logout' });
    }
  
    addTokenToBlacklist(token);
    return res.status(200).json({ message: 'Logout successful' });
}

export function makeGetUserProfileController({ getUserByIdLogic }) {
    return async function getUserProfileController(req, res, next) {
        try {
            const userId = req.user.idUser; 
            const userProfile = await getUserByIdLogic(userId);
            res.status(200).json(userProfile);
        } catch (error) {
            next(error); 
        }
    }
}
