import { Either } from "../../domain/logic/monad-logic.js";
import { ServerError, NotFoundError } from "../../domain/error/general-errors.js";
import { CredentialError } from "../../domain/error/credential-errors.js";
import { validateData } from "./validateData.js";

export function makeCreateGameLogic(createGameDB){
  return async function createGameLogic(data){
    const requiredFields = ["name", "gender", "platform"];
    if (!validateData(data, requiredFields)) {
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
      const requiredFields = ["name", "gender", "platform"];
      if (!id || !validateData(data, requiredFields)) {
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
