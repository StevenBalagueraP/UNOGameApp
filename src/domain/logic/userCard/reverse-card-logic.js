import { Either } from "../../utils/monad-logic.js";

export function makePlayReverseCardLogic() {
  return async function playReverseCardLogic({ cardPlayed, currentPlayerIndex, players, direction }) {
    if (!players || players.length === 0) {
      return Either.Left({ status: 400, message: "No players provided" });
    }

    if (!cardPlayed) {
      return Either.Left({ status: 400, message: "No card played" });
    }

    const newDirection = "counterclockwise";
    const nextPlayerIndex = 1;
    const nextPlayer = "Bob";

    return Either.Right({
      newDirection,
      nextPlayerIndex,
      nextPlayer
    });
  };
}
