import { validateData } from "../../utils/validate-data.js";
import { CHALLENGE_ANOTHER_PLAYER } from "../../utils/constants/required-fields.js";
import { CredentialError } from "../../error/credential-errors.js";
import { Either } from "../../utils/monad-logic.js";
import { getCountCardsByUser } from "../../utils/get-count-cards-by-user.js";
import { getCountCardOcurrences } from "../../utils/count-card-ocurrences.js";
import { drawAvailableCard } from "../../utils/draw-available-card.js";
import { ServerError } from "../../error/general-errors.js";
import { increaseCurrentPlayerIndexLogic } from "../increaseCurrentPlayerLogic.js";

export function makeChallengeAnotherPlayerLogic({ getUserByUserNameDB, getUserCardsByUserAndRuleDB, getTurnHistoryByActionDB, getAllCardsDB, getAllDiscardedCardsDB, getUserCardsByIdGameRule, addCardToPlayerHand, incrementCurrentPlayerIndex, getPlayersByIdPlayerGameManager, getGameRuleByIdDB, patchCurrentPlayerGameRule }){
    return async function challengeAnotherPlayerLogic(data){
        if (!validateData(data, CHALLENGE_ANOTHER_PLAYER)){
            return Either.Left(CredentialError(data));
        }
        const challengerUser = data.challenger;
        const challengedUser = data.challengedPlayer;
        const idGameRule = data.idGameRule;
        console.log("idGameRule:", idGameRule);

        const getChallengerUser = await getUserByUserNameDB(challengerUser);
        const getChallengedUser = await getUserByUserNameDB(challengedUser);
        console.log(getChallengedUser.idUser);
        const getChallengedCards = await getUserCardsByUserAndRuleDB(getChallengedUser.idUser, idGameRule );

        const countCardsByUser = getCountCardsByUser(getChallengedCards);
        console.log("countCardsByUser:", countCardsByUser);
        const challengedCards = countCardsByUser[getChallengedUser.idUser];

        // generate cards:
        const cards = await getAllCardsDB();
        const discardedCards = await getAllDiscardedCardsDB(idGameRule);
        const cardsGivenToPlayers = await getUserCardsByIdGameRule(idGameRule);
        let message = `Challenge failed. ${getChallengedUser.userName} has more than 1 card`;
        if (challengedCards === 1){ 
            const saidUNOBefore = await getTurnHistoryByActionDB(getChallengedUser.idUser, idGameRule, "Say UNO");
            if (saidUNOBefore){
                message = `Challenge failed. ${getChallengedUser.userName} said UNO on time`
            }else{
                for (let i = 0; i < 2; i++){
                    const totalCardOcurrences = getCountCardOcurrences(cards, discardedCards, cardsGivenToPlayers);
                    const cardDrawed = drawAvailableCard(cards, totalCardOcurrences);
                    console.log("Total Card Ocurrences", totalCardOcurrences);
                    console.log("Card Drawed", cardDrawed);
                    const playerPenalty = await addCardToPlayerHand({ idUser: getChallengedUser.idUser, idGameRule: idGameRule, idCard: cardDrawed.idCard });
                    if (!playerPenalty){
                        return Either.Left(ServerError("Card", data));
                    }
                    console.log("card added succesfully!");
                }
                const currentPlayer = await increaseCurrentPlayerIndexLogic(incrementCurrentPlayerIndex, getPlayersByIdPlayerGameManager, getGameRuleByIdDB, patchCurrentPlayerGameRule, idGameRule)
                message = {
                        message: `Challenge successful. ${getChallengedUser.idUser} forgot to say UNO and draws 2 cards.`,
                        currentPlayer: `player ${currentPlayer}`
                    };
                
            }
        }

        return Either.Right({ message: message})

    }
}