import { generateToken } from "../../infrastructure/services/jwt-service.js"
import { CredentialError } from "../error/credential-errors.js";
import { UserAlreadyExistsError, UserCreationError, UserNotFoundError, InvalidPasswordError } from "../error/auth-users-errors.js";
import { TokenMissingError } from "../error/token-errors.js";
import { Either } from "./monad-logic.js";
import { makeHashPasswordLogic, comparePassword } from "./hash-password.js";
import { validateData } from "./validateData.js";

export function makeCreateUserLogic({ createUserDB, getUserByEmailDB }) {
    return async function(data) {
        const dataList = ["userName", "password", "email"];
        if (!validateData(data, dataList)) {
            return Either.Left(CredentialError(data));
        }
        const hashedPassword = await makeHashPasswordLogic(data.password);
        const userData = { 
            ...data,
            password: hashedPassword
        };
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
        const dataList = ["userName", "password"];
        if (!validateData(data, dataList)) {
            return Either.Left(CredentialError(data));
        }
        const user = await getUserByUserNameDB(data.userName);
        if (!user) {
            return Either.Left(UserNotFoundError(data));
        }
        const isValidPassword = comparePassword(data.password, user.password);
        if (!isValidPassword) {
            return Either.Left(InvalidPasswordError(data));  
        }
        const token = generateToken(user.idUser, user.userName, user.email);
        return Either.Right({ access_token: token });
    }
}

export function makeLogOutUserLogic({ addTokenToBlacklist }) {
    return async function(token) {
        if (!token) {
            return Either.Left(TokenMissingError());
        }
        await addTokenToBlacklist(token);
        return Either.Right("Logout successful");
    }
}

export function makeGetUserByIdLogic({ getUserByIdDB }) {
    return async function(id) {
        if (!id) {
            return Either.Left(TokenMissingError());
        }
        const user = await getUserByIdDB(id);
        if (!user) {
            return Either.Left(UserNotFoundError(id));
        }
        return Either.Right(user);
    }
}
