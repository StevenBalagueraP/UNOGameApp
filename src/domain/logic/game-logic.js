import { Either } from "../../domain/utils/monad-logic.js";
import { validateData } from "../utils/validate-data.js";
import { GAME_REQUIRED_FIELDS } from "../../domain/utils/constants/required-fields.js";
import { ServerError, NotFoundError } from "../../domain/error/general-errors.js";
import { CredentialError } from "../../domain/error/credential-errors.js";

export function makeCreateGameLogic(createGameDB){
  return async function createGameLogic(data){
    if (!validateData(data, GAME_REQUIRED_FIELDS)) {
      return Either.Left(CredentialError(data));
    }
    const createGame = await createGameDB(data);
    if (!createGame) {
      return Either.Left(ServerError("Game", data));
    }
    return Either.Right(createGame);
  }
}
export function makeGetGameByIdLogic(getGameByIdDB) {
    return async function getGameByIdLogic(id) {
      if (!id) {
        return Either.Left(CredentialError({ id }));
      }
      const game = await getGameByIdDB(id);
      if (!game) {
        return Either.Left(NotFoundError("Game", id));
      }
      return Either.Right(game);
  };
}

export function makeUpdateGameByIdLogic(updateGameById) {
    return async function updateGameByIdLogic(id, data) {
      if (!id || !validateData(data, GAME_REQUIRED_FIELDS)) {
        return Either.Left(CredentialError(data));
      }
      const updatedGame = await updateGameById(id, data);
      if (!updatedGame) {
        return Either.Left(ServerError("Game", data));
      }
      return Either.Right(updatedGame);
  };
}
  
export function makeDeeleteGameByIdLogic(deleteGameById, getGameByIdDB) {
    return async function deleteGameByIdLogic(id) {
      if (!id) {
        return Either.Left(CredentialError({ id }));
      }
      const game = await getGameByIdDB(id);
      if (!game) {
        return Either.Left(NotFoundError("Game", id));
      }
      const deletedGame = await deleteGameById(id);

      return Either.Right(deletedGame);
  };
}
 
export function makePatchGameByIdLogic(patchGameById, getGameByIdDB) {
  return async function patchGameByIdLogic(id, description) {
    if (!id || !description) {
      return Either.Left(CredentialError({ id, description }));
    }
    const game = await getGameByIdDB(id);
    if (!game) {
      return Either.Left(NotFoundError("Game", id));
    }
    const updatedGame = await patchGameById(id, description);
    if (!updatedGame) {
      return Either.Left(ServerError("Game", { id, description }));
    }
    return Either.Right(updatedGame);
  };
}
