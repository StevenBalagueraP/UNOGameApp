import { Either } from "../../domain/utils/monad-logic.js";
import { validateData } from "../utils/validate-data.js";
import { CredentialError } from "../error/credential-errors.js";
import { ServerError, NotFoundError } from "../error/general-errors.js";
import { GAME_RULE_REQUIRED_FIELDS } from "../utils/constants/required-fields.js";

export function makeCreateGameRuleLogic(createGameRuleDB){
    return async function joinPlayerToTheGameLogic(data) {
        if (!validateData(data, GAME_RULE_REQUIRED_FIELDS)) {
            return Either.Left(CredentialError(data));
        }
        const gameRule = await createGameRuleDB(data);
        if (!gameRule) {
            return Either.Left(ServerError("Game Rule", data.gameRule));
        }
        const idGameRule = gameRule.idGameRule;
        return Either.Right({ 
            message: "Game Created Succesfully",
            game_id: idGameRule
        });
    }
}

export function makeGetGameStatusLogic(getGameRuleByIdDB){
    return async function getGameStatusLogic(idGameRule){
        console.log("getGameStatusLogic called with idGameRule:", idGameRule || "undefined");
        if (!idGameRule){
            return Either.Left(CredentialError(idGameRule));
        }

        const gameRule = await getGameRuleByIdDB(idGameRule)
        if (!gameRule){
            return Either.Left(NotFoundError("Game Rule", idGameRule))
        }
        const statusResponse = {
            idGame: gameRule.idGameRule,
            status: gameRule.status
        }
        return Either.Right(statusResponse);
    }
}

export function makeGetCurrentPlayerLogic({ getGameRuleByIdDB, getPlayersByIdPlayerGameManager, getUserByIdDB }) {
    return async function getCurrentPlayerLogic(idGameRule) {
        if (!idGameRule) {
            return Either.Left(CredentialError(idGameRule));
        }

        // Primero obtenemos gameRule
        const gameRule = await getGameRuleByIdDB(idGameRule);
        if (!gameRule) {
            return Either.Left(NotFoundError("Game Rule", idGameRule));
        }

        // Luego obtenemos los jugadores
        const playersRaw = await getPlayersByIdPlayerGameManager(idGameRule);
        const users = playersRaw.map(player => player.idUser);

        const currentUser = users[gameRule.currentPlayer - 1];
        const user = await getUserByIdDB(currentUser);

        console.log("user: ", user.userName);

        return Either.Right({ current_player: user.userName });
    };
}
