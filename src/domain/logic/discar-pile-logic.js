import { Either } from "../../domain/utils/monad-logic.js";
import { CredentialError } from "../error/credential-errors.js";
import { NotFoundError } from "../error/general-errors.js";

export function makeGetTopDiscardedCardLogic(getTopDiscardedCardDB){
    return async function getTopDiscardedCardLogic(idGameRule) {
        if (!idGameRule) {
            return Either.Left(CredentialError({ idGameRule }));
        }
        const topDiscardedCard = await getTopDiscardedCardDB(idGameRule);
        console.log(idGameRule);
        if (!topDiscardedCard) {
            return Either.Left(NotFoundError("Top Discarded Card", idGameRule));
        }
        return Either.Right(topDiscardedCard);
    }
}