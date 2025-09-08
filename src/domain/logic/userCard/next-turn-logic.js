import { Either } from "../../utils/monad-logic.js";

export function makeNextTurnLogic() {
  return async function nextTurnLogic({ players, currentPlayerIndex }) {
    if (!players || players.length === 0) {
      return Either.Left({ status: 400, message: "No players provided" });
    }

    if (currentPlayerIndex < 0 || currentPlayerIndex >= players.length) {
      return Either.Left({ status: 400, message: "Invalid currentPlayerIndex" });
    }

    const nextPlayerIndex = (currentPlayerIndex + 1) % players.length;
    const nextPlayer = players[nextPlayerIndex];

    return Either.Right({
      nextPlayerIndex,
      nextPlayer
    });
  };
}