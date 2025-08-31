import { Either } from "../../utils/monad-logic.js";
import { PLAY_DRAW_CARD_REQUIRED_FIELDS } from "../../utils/constants/required-fields.js";
import { validateData } from "../../utils/validate-data.js";
import { CredentialError } from "../../error/credential-errors.js";
import { NotFoundError } from "../../error/general-errors.js";
import { makePlayACardLogic } from "./user-card-logic.js";
import { makeDrawACardFromDeckLogic } from "./draw-a-card-from-deck-logic.js";

export function makePlayOrDrawACardLogic({ getUserByUserNameDB, getCardByIdDB, getCardsByIdDB,  getUserCardsByUserAndRuleDB, getTopDiscardedCardDB, deleteUserCardByIdDB, addTurnHistoryDB, createDiscardPileDB, getAllCardsDB, getUserCardsByIdGameRule, getAllDiscardedCardsDB, addCardToPlayerHand }){
    return async function PlayOrDrawACardLogic(data) {
        if (!validateData(data, PLAY_DRAW_CARD_REQUIRED_FIELDS)){
            return Either.Left(CredentialError(data));
        }
        const player = data.player;
        const action = data.action;
        const idGameRule = data.idGameRule;

        let messageValue = "";

        if (action === "play-card"){
            if (!data.card){
                return Either.Left(CredentialError(card));
            }
            const card = data.card;
            const playACardLogic = makePlayACardLogic({getCardByIdDB, getTopDiscardedCardDB, getUserByUserNameDB, getUserCardsByUserAndRuleDB, getCardsByIdDB, addTurnHistoryDB, deleteUserCardByIdDB, createDiscardPileDB});
            const result = await playACardLogic({
                player: player,
                cardPlayed: card,
                idGameRule: idGameRule
            });
            messageValue = result.value;
        }
        
        else if (action === "draw-card"){
            const drawACardFromDeckLogic = makeDrawACardFromDeckLogic({ getUserByUserNameDB, getAllCardsDB, getAllDiscardedCardsDB, getUserCardsByIdGameRule, addTurnHistoryDB, addCardToPlayerHand, getUserCardsByUserAndRuleDB, getTopDiscardedCardDB, getCardByIdDB });
            const result = await drawACardFromDeckLogic({
                player: player,
                idGameRule: idGameRule
            });
            messageValue = result.value;
        }
        else{
            return Either.Left(NotFoundError("Action", action));
        }

        return Either.Right({ message: messageValue });
    }
}