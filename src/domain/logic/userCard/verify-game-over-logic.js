import { Either } from "../../utils/monad-logic.js";
import { CredentialError } from "../../error/credential-errors.js";
import { ServerError } from "../../error/general-errors.js";
import { validateData } from "../../utils/validate-data.js";
import { VERIFY_GAME_OVER_REQUIRED_FIELDS } from "../../utils/constants/required-fields.js";
import { getCountCardsByUser } from "../../utils/get-count-cards-by-user.js";

export function makeVerifyGameOverLogic({ getUserByUserNameDB, getUserCardsByUserAndRuleDB, getUserCardsByIdGameRule }){
    return async function verifyGameOverLogic(data) {
        if (!validateData(data, VERIFY_GAME_OVER_REQUIRED_FIELDS)){
            return Either.Left(CredentialError(data));
        }

        const player = data.player;
        const idGameRule = data.idGameRule;

        const userByUserName = await getUserByUserNameDB(player);
        const userCards = await getUserCardsByUserAndRuleDB(userByUserName.idUser, idGameRule);
        const countUserCardsOccurences = getCountCardsByUser(userCards);

        const entries = Object.entries(countUserCardsOccurences);
        let messageValue = `the game keep playing!!`;
        let scorePlayers = {};

        if (entries.length === 0) {
            const usersCards = await getUserCardsByIdGameRule(idGameRule);
            const scoreUsers = getCountCardsByUser(usersCards);
            console.log("Scores: ", JSON.stringify(scoreUsers, null, 2));
            messageValue = `${userByUserName.userName} has won the game!`;
            scorePlayers = scoreUsers;
        }

        return Either.Right({
            message: messageValue,
            score: scorePlayers
        });
    }
}