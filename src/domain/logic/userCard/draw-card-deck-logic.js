import { Either } from "../../utils/monad-logic.js";

export function makeDrawCardLogic() {
  return async function drawCardLogic({ playerHand, deck, currentCard }) {
    if (!Array.isArray(playerHand) || !Array.isArray(deck)) {
      return Either.Left({ status: 400, message: "playerHand y deck deben ser arrays" });
    }
    if (!currentCard || typeof currentCard !== "string") {
      return Either.Left({ status: 400, message: "currentCard inválido" });
    }

    const newHand = [...playerHand];
    const remainingDeck = [...deck];
    let drawnCard = null;
    let playable = false;

    while (remainingDeck.length > 0) {
      const card = remainingDeck.shift();
      newHand.push(card);
      drawnCard = card;

      const [cardColor, cardValue] = card.split("_");
      const [currentColor, currentValue] = currentCard.split("_");

      if (cardColor === currentColor || cardValue === currentValue || cardColor === "wild") {
        playable = true;
        break;
      }
    }

    return Either.Right({
      newHand,
      drawnCard,
      playable
    });
  };
}
