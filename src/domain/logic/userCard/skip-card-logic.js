import { Either } from "../../utils/monad-logic.js";
import { NotFoundError } from "../../error/general-errors.js";

export function makePlaySkipCardLogic({ getCardByColorAndValueDB, getUserByUserNameDB, getUserCardsByUserAndRuleDB }) {
  return async function playSkipCardLogic({ cardPlayed, currentPlayerIndex, players, directionn, idGameRule }) {
    if (!players || players.length === 0) {
      return Either.Left({ status: 400, message: "No players provided" });
    }

    if (!cardPlayed) {
      return Either.Left({ status: 400, message: "No card played" });
    }

    const currentUser = players[currentPlayerIndex];
    const currentUserInfo = await getUserByUserNameDB(currentUser);
    const userCards = await getUserCardsByUserAndRuleDB(currentUserInfo.idUser, idGameRule);

    const [color, value] = cardPlayed.split(" ");
    const cardByColorAndValue = await getCardByColorAndValueDB(color, value);
    if (!cardByColorAndValue){
      return Either.Left(NotFoundError("Card", cardPlayed));
    }

    const hasCard = userCards.some(card => card.idCard === cardByColorAndValue.idCard);
    if (!hasCard) {
      return Either.Left({ status: 400, message: `User ${currentUser} does not have the card ${cardPlayed}` });
    }

    const isSkip = value.toLowerCase() === "skip";

    let nextPlayerIndex = isSkip 
      ? currentPlayerIndex + 2 
      : currentPlayerIndex + 1;
    nextPlayerIndex = nextPlayerIndex % players.length;

    const skippedPlayerIndex = isSkip 
      ? (currentPlayerIndex + 1) % players.length 
      : null;

    const nextPlayer = players[nextPlayerIndex];
    const skippedPlayer = skippedPlayerIndex !== null ? players[skippedPlayerIndex] : null;

    return Either.Right({
      nextPlayerIndex,
      nextPlayer,
      skippedPlayer
    });
  };
}
