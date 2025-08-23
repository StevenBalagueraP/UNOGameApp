import { Either } from "../utils/monad-logic.js";
import { CredentialError } from "../error/credential-errors.js";
import { ServerError, NotFoundError } from "../error/general-errors.js";
import { validateData } from "../utils/validate-data.js";
import { PLAYER_REQUIRED_FIELDS } from "../utils/constants/required-fields.js";

export function makeCreatePlayerLogic({ createPlayerDB}){
  return async function createPlayerLogic(data) {
    if (!validateData(data, PLAYER_REQUIRED_FIELDS)) {
      return Either.Left(CredentialError(data));
    };
    const createdPlayer = await createPlayerDB(data);
    if (!createdPlayer) {
      return Either.Left(ServerError("Player", data));
    }
    return Either.Right(createdPlayer);
  }
}

export function makeGetPlayerByIdLogic({ getPlayerByIdDB }) {
  return async function getPlayerByIdLogic(id) {
    if (!id) {
      return Either.Left(CredentialError({ id }));
    }
    const player = await getPlayerByIdDB(id);
    if (!player) {
      return Either.Left(NotFoundError("Player", id));
    }
    return Either.Right(player);
  }
}

export function makeUpdatePlayerLogic({ updatePlayerById }) {
  return async function updatePlayerLogic(id, data) {
    if (!validateData(data, PLAYER_REQUIRED_FIELDS)) {
      console.log("Invalid data:", { id, ...data });
      return Either.Left(CredentialError({ id, ...data }));
    }
    const updatedPlayer = await updatePlayerById(id, data);
    if (!updatedPlayer) {
      return Either.Left(ServerError("Player", { id, ...data }));
    }
    return Either.Right(updatedPlayer);
  }
}

export function makeDeletePlayerLogic({ deletePlayerById, getPlayerByIdDB }) {
  return async function deletePlayerLogic(id) {
    if (!id) {
      return Either.Left(CredentialError({ id }));
    }
    const player = await getPlayerByIdDB(id);
    if (!player) {
      return Either.Left(NotFoundError("Player", id));
    }
    await deletePlayerById(id);
    return Either.Right("Player deleted successfully");
  }
}