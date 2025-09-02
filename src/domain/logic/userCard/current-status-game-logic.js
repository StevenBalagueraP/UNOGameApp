import { Either } from "../../utils/monad-logic.js";
import { CredentialError } from "../../error/credential-errors.js";
export function makeCurrentStatusGameLogic({ getTopDiscardedCardDB, getGameRuleByIdDB, getUserCardsByIdGameRule, getUserByIdDB, getCardByIdDB, getTurnHistoryByIdGameRule }){
    return async function currentStatusGameLogic(data){
        if (!data.idGameRule){
            return Either.Left(CredentialError(data));
        }
        const idGameRule = data.idGameRule;
        
        // top card

        const discardedCard = await getTopDiscardedCardDB(idGameRule);
        const discardedCardID = await getCardByIdDB(discardedCard.idCard);
        const currentTopCard = `${discardedCardID.color} ${discardedCardID.value}`; 

        // current player

        const gameRuleById = await getGameRuleByIdDB(idGameRule);
        const currentPlayerIndex = gameRuleById.currentPlayer;
        const userCards = await getUserCardsByIdGameRule(idGameRule);
        const users = [...new Set(userCards.map(user => user.idUser))];
        const currentPlayerPosition = users.indexOf(currentPlayerIndex) + 1;
        const currentUser = await getUserByIdDB(currentPlayerPosition);
        const currentUserNamePlayer = currentUser.userName;

        // Hands

        const detailedByUser = {};
        await Promise.all(
          userCards.map(async (card) => {
            const user = await getUserByIdDB(card.idUser);
            const cardInfo = await getCardByIdDB(card.idCard);
        
            if (user && cardInfo) {
              if (!detailedByUser[user.userName]) {
                detailedByUser[user.userName] = [];
              }
              detailedByUser[user.userName].push(`${cardInfo.color} ${cardInfo.value}`);
            }
          })
        );

        // turnHistory

        const turnHistoryRaw = await getTurnHistoryByIdGameRule(idGameRule);
        const turnHistory = await Promise.all(
            turnHistoryRaw.map(async (item) => {
              const user = await getUserByIdDB(item.idUser);
              return {
                player: user.userName,
                action: item.action
              };
            })
          );
          
          console.log(turnHistory);

        const message = {
            currentPLayer: currentUserNamePlayer,
            topCard: currentTopCard,
            hands: detailedByUser,
            turnHistory: turnHistory
        }


        return Either.Right(message); 
    }
}