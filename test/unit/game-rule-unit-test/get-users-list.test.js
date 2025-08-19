import { makeGetPlayersGameLogic } from "../../../src/domain/logic/player-game-manager-logic.js";
import { Either } from "../../../src/domain/logic/monad-logic.js";
import { CredentialError } from "../../../src/domain/error/credential-errors";
import { ThereAreNoPlayersError } from "../../../src/domain/error/player-game-manager-error.js";
import { jest } from '@jest/globals';

describe("makeGetPlayersGameLogic", () => {
  let getPlayersByIdPlayerGameManager;
  let getUsersByIdsDB;
  let getPlayersGameLogic;

  beforeEach(() => {
    getPlayersByIdPlayerGameManager = jest.fn();
    getUsersByIdsDB = jest.fn();
    getPlayersGameLogic = makeGetPlayersGameLogic(
      getPlayersByIdPlayerGameManager,
      getUsersByIdsDB
    );
  });

  it("should return CredentialError if idGameRule is missing", async () => {
    const result = await getPlayersGameLogic(null);

    expect(result.isLeft).toBe(true);
    expect(result.value).toEqual(
      CredentialError({ idGameRule: null })
    );
  });

  it("should return ThereAreNoPlayersError if no players are found", async () => {
    getPlayersByIdPlayerGameManager.mockResolvedValue([]);

    const result = await getPlayersGameLogic("game123");

    expect(result.isLeft).toBe(true);
    expect(result.value).toEqual(
      ThereAreNoPlayersError("game123")
    );
  });

  it("should return usernames when players exist", async () => {
    getPlayersByIdPlayerGameManager.mockResolvedValue([
      { idUser: "u1" },
      { idUser: "u2" }
    ]);
    getUsersByIdsDB.mockResolvedValue([
      { userName: "Alice" },
      { userName: "Bob" }
    ]);

    const result = await getPlayersGameLogic("game123");

    expect(result.isRight).toBe(true);
    expect(result.value).toEqual({
      gameId: "game123",
      players: ["Alice", "Bob"]
    });
  });
});
