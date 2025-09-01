import { increaseCurrentPlayerIndexLogic } from "../../../src/domain/logic/increaseCurrentPlayerLogic.js";
import { jest } from "@jest/globals";

describe("increaseCurrentPlayerIndexLogic", () => {
  let incrementCurrentPlayerIndex, getPlayersByIdPlayerGameManager, getGameRuleByIdDB, patchCurrentPlayerGameRule;

  beforeEach(() => {
    incrementCurrentPlayerIndex = jest.fn();
    getPlayersByIdPlayerGameManager = jest.fn();
    getGameRuleByIdDB = jest.fn();
    patchCurrentPlayerGameRule = jest.fn();
  });

  test("incrementa el índice del jugador y retorna currentPlayer si no supera totalPlayers", async () => {
    getPlayersByIdPlayerGameManager.mockResolvedValue([{ id: 1 }, { id: 2 }, { id: 3 }]);
    incrementCurrentPlayerIndex.mockResolvedValue();
    getGameRuleByIdDB.mockResolvedValue({ currentPlayer: 2 });
    patchCurrentPlayerGameRule.mockResolvedValue();

    const result = await increaseCurrentPlayerIndexLogic(
      incrementCurrentPlayerIndex,
      getPlayersByIdPlayerGameManager,
      getGameRuleByIdDB,
      patchCurrentPlayerGameRule,
      1 // idGameRule
    );

    expect(result).toBe(2);
    expect(incrementCurrentPlayerIndex).toHaveBeenCalledWith(1);
    expect(patchCurrentPlayerGameRule).not.toHaveBeenCalled();
  });

  test("si currentPlayer > totalPlayers, patchCurrentPlayerGameRule es llamado y retorna 1", async () => {
    getPlayersByIdPlayerGameManager.mockResolvedValue([{ id: 1 }, { id: 2 }]); // totalPlayers = 2
    incrementCurrentPlayerIndex.mockResolvedValue();
    getGameRuleByIdDB.mockResolvedValue({ currentPlayer: 3 }); // currentPlayer > totalPlayers
    patchCurrentPlayerGameRule.mockResolvedValue();

    const result = await increaseCurrentPlayerIndexLogic(
      incrementCurrentPlayerIndex,
      getPlayersByIdPlayerGameManager,
      getGameRuleByIdDB,
      patchCurrentPlayerGameRule,
      1
    );

    expect(result).toBe(1);
    expect(incrementCurrentPlayerIndex).toHaveBeenCalledWith(1);
    expect(patchCurrentPlayerGameRule).toHaveBeenCalledWith(1);
  });
});
