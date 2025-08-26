import { generateToken } from "../../infrastructure/services/jwt-service.js"
import { CredentialError } from "../error/credential-errors.js";
import { UserAlreadyExistsError, UserCreationError, UserNotFoundError, InvalidPasswordError } from "../error/auth-users-errors.js";
import { TokenMissingError } from "../error/token-errors.js";
import { Either } from "../utils/monad-logic.js";
import { makeHashPasswordLogic, comparePassword } from "../../domain/utils/hash-password.js";
import { validateData } from "../utils/validate-data.js";
import { REGISTER_USER_REQUIRED_FIELDS, LOGIN_USER_REQUIRED_FIELDS } from "../utils/constants/required-fields.js";

export function makeCreateUserLogic({ createUserDB, getUserByEmailDB }) {
    return async function(data) {
        if (!validateData(data, REGISTER_USER_REQUIRED_FIELDS)) {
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
        if (!validateData(data, LOGIN_USER_REQUIRED_FIELDS)) {
            return Either.Left(CredentialError(data));
        }
        const user = await getUserByUserNameDB(data.userName);
        if (!user) {
            return Either.Left(UserNotFoundError(data));
        }
        const isValidPassword = await comparePassword(data.password, user.password);
        if (!isValidPassword) {
            return Either.Left(InvalidPasswordError(data));  
        }
        const token = generateToken(user.idUser, user.userName, user.email);
        return Either.Right({ access_token: token });
    }
}

export function makeLogOutUserLogic({ addTokenToBlacklist }) {
    return async function(token) {
      if (token === null || token === undefined) {  // solo null o undefined son inválidos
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
