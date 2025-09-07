import { Either } from "../../utils/monad-logic.js";
import { validateData } from "../../utils/validate-data.js";
import { CURRENT_OWN_PLAYER_CARDS_REQUIRED_FIELDS } from "../../utils/constants/required-fields.js";
import { CredentialError } from "../../error/credential-errors.js";

export function makeGetOwnUserCardsLogic({ getUserByUserNameDB, getUserCardsByUserAndRuleDB, getCardByIdDB, getUserByIdDB }){
    return async function getOwnUserCardsLogic(data){
        if (!validateData(data, CURRENT_OWN_PLAYER_CARDS_REQUIRED_FIELDS)){
            return Either.Left(CredentialError(data));
        }
        const idGameRule = data.idGameRule;
        const userName = data.player;
        const user = await getUserByUserNameDB(userName);
        const userCards = await getUserCardsByUserAndRuleDB(user.idUser, idGameRule);
        console.log(JSON.stringify(userCards, null, 2));

        const hand = [];
        await Promise.all(
            userCards.map(async (userCard) => {
                const user = await getUserByIdDB(userCard.idUser);
                const cardInfo = await getCardByIdDB(userCard.idCard);
                if (user && cardInfo) {
                    hand.push(`${cardInfo.color} ${cardInfo.value}`);
                }
            })
        );

        const response = {
            player: user.userName,
            hand
        };

        return Either.Right(response);
    }
}