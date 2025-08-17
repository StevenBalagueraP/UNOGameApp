import { Either } from "../../domain/logic/monad-logic.js";
import { CredentialError } from "../error/credential-errors.js";
import { ServerError, NotFoundError } from "../error/general-errors.js";
import { validateData } from "./validateData.js";

export function makeCreatePlayerLogic({ createPlayerDB}){
  return async function createPlayerLogic(data) {
    const requiredFields = ["name", "age", "email"];
    if (!validateData(data, requiredFields)) {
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
    const requiredFields = ["name", "age", "email"];
    if (!validateData(data, requiredFields)) {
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