import { generateToken } from "../../infrastructure/services/jwt-service.js"
import { CredentialError } from "../error/credential-errors.js";
import { UserAlreadyExistsError, UserCreationError } from "../error/auth-users-errors.js";
import { Either } from "./monad-logic.js";

import bcrypt from 'bcrypt';

export function makeCreateUserLogic({ createUserDB, getUserByEmailDB }) {
    return async function(data) {
        const isValidCredentials = data.userName && data.password && data.email;
        if (!isValidCredentials) {
            return Either.Left(CredentialError(data));
        }
        const saltRounds = 10; 
        const hashedPassword = await bcrypt.hash(data.password, saltRounds);
        const userData = { 
            ...data,
            password: hashedPassword
        }
        const existingUser = await getUserByEmailDB(data.email);
        if (existingUser) {
            return Either.Left(UserAlreadyExistsError(data));
        }
        const createdUser = await createUserDB(userData);
        if (!createdUser) {
            return Either.Left(UserCreationError(data));
        }
        return Either.Right({ createdUser });
    }
}

export function makeLoginUserLogic({ getUserByUserNameDB }) {
    return async function(data) {
        if (!data.userName || !data.password) {
            return { ok: false, status: 400, message: "Missing required fields: username or password"}
        }
        const user = await getUserByUserNameDB(data.userName);
        if (!user) {
            return { ok: false, status: 404, message: "User not found"}
        }
        const isValidPassword = await bcrypt.compare(data.password, user.password);
        if (!isValidPassword) {
            return { ok: false, status: 401, message: "Invalid password"}
        }
        const token = generateToken(user.idUser, user.userName, user.email);
        return { ok: true, access_token: token };
    }
}

export function makeLogOutUserLogic({ addTokenToBlacklist }) {
    return async function(token) {
        if (!token) {
            return { ok: false, status: 400, message: "Token is required for logout" };
        }
        await addTokenToBlacklist(token);
        return { ok: true, message: "Logout successful" };
    }
}

export function makeGetUserByIdLogic({ getUserByIdDB }) {
    return async function(id) {
        if (!id) {
            return { ok: false, status: 400, message: "User ID is required" };
        }
        const user = await getUserByIdDB(id);
        if (!user) {
            return { ok: false, status: 404, message: `User with id ${id} not found` };
        }
        return { ok: true, value: user };
    }
}
