import { Either } from "../../utils/monad-logic.js";
import { NotFoundError } from "../../error/general-errors.js";

export function makePlayReverseCardLogic({ getCardByColorAndValueDB, getUserByUserNameDB, getUserCardsByUserAndRuleDB }) {
  return async function playReverseCardLogic({ cardPlayed, currentPlayerIndex, players, direction, idGameRule }) {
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
    if (!cardByColorAndValue) {
      return Either.Left(NotFoundError("Card", cardPlayed));
    }

    const hasCard = userCards.some(card => card.idCard === cardByColorAndValue.idCard);
    if (!hasCard) {
      return Either.Left({ status: 400, message: `User ${currentUser} does not have the card ${cardPlayed}` });
    }

    const isReverse = value.toLowerCase() === "reverse";

    const newDirection = isReverse
      ? direction.toLowerCase() === "clockwise" ? "counterclockwise" : "clockwise"
      : direction;

    let nextPlayerIndex;
    if (isReverse) {
      nextPlayerIndex = (currentPlayerIndex - 1 + players.length) % players.length;
    } else {
      nextPlayerIndex = (currentPlayerIndex + 1) % players.length;
    }

    const nextPlayer = players[nextPlayerIndex];

    return Either.Right({
      newDirection,
      nextPlayerIndex,
      nextPlayer
    });
  };
}
