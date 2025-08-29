import { CredentialError } from "../../error/credential-errors.js";
import { NotFoundError, ServerError } from "../../error/general-errors.js";
import { Either } from "../../utils/monad-logic.js";
import { validateData } from "../../utils/validate-data.js";
import { SPECIAL_VALUE_CARDS_FIELDS } from "../../utils/constants/required-fields.js";
import { getCountCardOcurrences } from "../../utils/count-card-ocurrences.js";
import { drawAvailableCard } from "../../utils/draw-available-card.js";

export function makeDrawACardFromDeckLogic({ getUserByUserNameDB, getAllCardsDB, getAllDiscardedCardsDB, getUserCardsByIdGameRule, addTurnHistoryDB, addCardToPlayerHand, getUserCardsByUserAndRuleDB, getTopDiscardedCardDB, getCardByIdDB }) {
    return async function drawACardFromDeckLogic(data) {
      if (!validateData(data, ["player", "idGameRule"])) {
        return Either.Left(CredentialError(data));
      }
  
      const user = await getUserByUserNameDB(data.player);
      if (!user) {
        return Either.Left(NotFoundError("User", data.player));
      }
      
      const topDiscardedCard = await getTopDiscardedCardDB(data.idGameRule);
      const discardedCardInfo = await getCardByIdDB(topDiscardedCard.idCard);
      const userCards = await getUserCardsByUserAndRuleDB(user.idUser, data.idGameRule);
      const userCardIds = userCards.map(c => c.idCard);
      const userCardsData = await Promise.all(
        userCardIds.map(id => getCardByIdDB(id))
      );
      const colorUserCardsData = userCardsData.map(card => card.color)
      const valueUserCardsData = userCardsData.map(card => card.value);
      const hasSameColorCard = colorUserCardsData.some(card => card === discardedCardInfo.color);
      const hasSameValueCard = valueUserCardsData.some(card => card === discardedCardInfo.value);
      const hasWildCard = colorUserCardsData.some(card => SPECIAL_VALUE_CARDS_FIELDS.includes(card));
      console.log("someCOlor", hasSameColorCard);
      console.log("someValue", hasSameValueCard);
      console.log("someSpecial", hasWildCard);

      let cardNameDrawed = "None";
      let userMessage = `${user.userName} does not need to drew a card`
  
      if (!(hasSameColorCard || hasSameValueCard || hasWildCard)){
        const cards = await getAllCardsDB();
        const getAllDiscardedCards = await getAllDiscardedCardsDB(data.idGameRule);
        const getPlayerCards = await getUserCardsByIdGameRule(data.idGameRule);
        const totalCount = getCountCardOcurrences(cards, getAllDiscardedCards, getPlayerCards);
        let cardDrawed = drawAvailableCard(cards, totalCount);
        cardNameDrawed = `${cardDrawed.color} ${cardDrawed.value}`;
        console.log("cardDrawed", cardDrawed);
        console.log(`totalCount:`, totalCount);
        const addCard = await addCardToPlayerHand({idUser: user.idUser, idGameRule: data.idGameRule, idCard: cardDrawed.idCard});
        if (!addCard){
            Either.Left(ServerError("User Card", cardDrawed.idCard));
        }
        const addToHistory = await addTurnHistoryDB({idCard: cardDrawed.idCard, idUser: user.idUser, idGameRule: data.idGameRule, action: "Drew a card"});
        if (!addToHistory){
            Either.Left(ServerError("User Card", cardDrawed.idCard));
        }
        userMessage = `${user.userName} Maria drew a card from the deck.`

      }
  
      return Either.Right({
        userMessage: userMessage,
        cardDrawn: cardNameDrawed,
      });
    };
  }
