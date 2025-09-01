import {
    GameCannotBeStartedError,
    PlayerCannotLeaveGameError,
    GameCannotBeFinishedError,
    ThereAreNoPlayersError
  } from "../../../src/domain/error/player-game-manager-error.js";
  
  describe("Player Game Manager Errors", () => {
  
    test("GameCannotBeStartedError devuelve el objeto correcto", () => {
      const value = { gameId: 1 };
      const error = GameCannotBeStartedError(value);
      expect(error).toEqual({
        type: "PlayerGameManagerError",
        message: "Game cannot be started",
        value,
        status: 403
      });
    });
  
    test("PlayerCannotLeaveGameError devuelve el objeto correcto", () => {
      const value = { playerId: 2 };
      const error = PlayerCannotLeaveGameError(value);
      expect(error).toEqual({
        type: "PlayerGameManagerError",
        message: "Player cannot leave the game",
        value,
        status: 403
      });
    });
  
    test("GameCannotBeFinishedError devuelve el objeto correcto", () => {
      const value = { gameId: 1 };
      const error = GameCannotBeFinishedError(value);
      expect(error).toEqual({
        type: "PlayerGameManagerError",
        message: "Game cannot be finished",
        value,
        status: 403
      });
    });
  
    test("ThereAreNoPlayersError devuelve el objeto correcto", () => {
      const value = { gameId: 1 };
      const error = ThereAreNoPlayersError(value);
      expect(error).toEqual({
        type: "PlayerGameManagerError",
        message: "There are no players in this game",
        value,
        status: 403
      });
    });
  
  });
  