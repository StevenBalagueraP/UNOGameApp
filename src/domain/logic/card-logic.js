import { Either } from "../../domain/utils/monad-logic.js";
import { validateData } from "../utils/validate-data.js";
import { CredentialError } from "../error/credential-errors.js";
import { ServerError, NotFoundError } from "../error/general-errors.js";
import { CARD_REQUIRED_FIELDS } from "../utils/constants/required-fields.js";

export function makeCreateCardLogic({ createCardDB }) {
  return async function createCardLogic(data) {
    if (!validateData(data, CARD_REQUIRED_FIELDS)) {
      return Either.Left(CredentialError(data));
    }
    const createdCard = await createCardDB(data);
    if (!createdCard) {
      return Either.Left(ServerError("Card", data));
    }
    return Either.Right(createdCard);
  };
}

export function makeGetCardByIdLogic({ getCardByIdDB }) {
  return async function getCardByIdLogic(id) {
    if (!id) {
      return Either.Left(CredentialError({ id }));
    }
    const card = await getCardByIdDB(id);
    if (!card) {
      return Either.Left(NotFoundError("Card", id));
    }
    return Either.Right(card);
  };
}

export function makeUpdateCardLogic({ updateCardById }) {
  return async function updateCardLogic(id, data) {
    if (!id || !validateData(data, CARD_REQUIRED_FIELDS)) {
      return Either.Left(CredentialError({ id, data }));
    }
    const updatedCard = await updateCardById(id, data);
    if (!updatedCard) {
      return Either.Left(ServerError("Card", { id, data }));
    }
    return Either.Right(updatedCard);
  };
  
}

export function makeDeleteCardLogic({ deleteCardById, getCardByIdDB }) {
  return async function deleteCardLogic(id) {
    if (!id) {
      return Either.Left(CredentialError({ id }));
    }
    const card = await getCardByIdDB(id);
    if (!card) {
      return Either.Left(NotFoundError("Card", id));
    }
    await deleteCardById(id);
    return Either.Right("Card deleted successfully");
  };
}

