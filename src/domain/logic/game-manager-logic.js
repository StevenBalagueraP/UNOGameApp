import { Either } from "../../domain/utils/monad-logic.js";
import { validateData } from "../utils/validate-data.js";
import { CredentialError } from "../../domain/error/credential-errors.js";
import { ServerError, NotFoundError } from "../../domain/error/general-errors.js";
import { GAME_MANAGER_REQUIRED_FIELDS } from "../utils/constants/required-fields.js";

export function makeCreateGameManagerLogic(createGameManagerDB) {
  return async function createGameManagerLogic(data) {
    if (!validateData(data, GAME_MANAGER_REQUIRED_FIELDS)) {
      return Either.Left(CredentialError(data));
    }
    const createdGameManager = await createGameManagerDB(data);
    if (!createdGameManager){
      return Either.Left(ServerError("Game Manager", data));
    }
    return Either.Right(createdGameManager);
  };
}

export function makeGetGameManagerByIdLogic(getGameManagerByIdDB) {
  return async function getGameManagerByIdLogic(id) {
    if (!id) {
      return Either.Left(CredentialError({ id }));
    }
    const gameManager = await getGameManagerByIdDB(id);
    if (!gameManager) {
      return Either.Left(NotFoundError("Game Manager", id));
    }
    return Either.Right(gameManager);
  };
}
  
export function makeUpdateGameManagerByIdLogic(updateGameManagerById) {
  return async function updateGameManagerByIdLogic(id, data) {
    if (!id || !validateData(data, GAME_MANAGER_REQUIRED_FIELDS)) {
      return Either.Left(CredentialError({ id, ...data }));
    }
    const updatedGameManager = await updateGameManagerById(id, data);
    if (!updatedGameManager) {
      return Either.Left(ServerError("Game Manager", { id, ...data }));
    }
    return Either.Right(updatedGameManager);
  };
}

export function makeDeleteGameManagerByIdLogic(deleteGameManagerById, getGameManagerByIdDB) {
  return async function deleteGameManagerByIdLogic(id) {
    if (!id) {
      return Either.Left(CredentialError({ id }));
    }
    const gameManager = await getGameManagerByIdDB(id);
    if (!gameManager) {
      return Either.Left(NotFoundError("Game Manager", id));
    }
    await deleteGameManagerById(id);
    return Either.Right("Game Manager deleted successfully");
  };
}