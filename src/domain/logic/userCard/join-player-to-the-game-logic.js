import { Either } from "../../utils/monad-logic.js";
import { validateData } from "../../utils/validate-data.js";
import { JOIN_PLAYER_TO_THE_GAME_REQUIRED_FIELDS } from "../../utils/constants/required-fields.js";
import { CredentialError } from "../../error/credential-errors.js";

export function makeJoinPlayerToTheGameLogic({ }){
    return async function joinPlayerToTheGameLogic(data) {
        if (!validateData(data, JOIN_PLAYER_TO_THE_GAME_REQUIRED_FIELDS)){
            return Either.Left(CredentialError(data));
        }
        return Either.Right(":)");
    }
}
