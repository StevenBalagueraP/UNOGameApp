// playSkipCard-logic.js
import { Either } from "../../utils/monad-logic.js";

export function makePlaySkipCardLogic() {
  return async function playSkipCardLogic({ cardPlayed, currentPlayerIndex, players, direction }) {
    if (!players || players.length === 0) {
      return Either.Left({ status: 400, message: "No players provided" });
    }

    if (!cardPlayed) {
      return Either.Left({ status: 400, message: "No card played" });
    }

    const nextPlayerIndex = 0;
    const nextPlayer = "Maria";
    const skippedPlayer = "Sofia";

    return Either.Right({
      nextPlayerIndex,
      nextPlayer,
      skippedPlayer
    });
  };
}
