import { makeGetCurrentPlayerLogic } from "../../../src/domain/logic/game-rule-logic.js";
import { jest } from "@jest/globals";
import { CredentialError } from "../../../src/domain/error/credential-errors.js";
import { NotFoundError } from "../../../src/domain/error/general-errors.js";

describe("getCurrentPlayerLogic", () => {

  test("should return Left when idGameRule is missing", async () => {
    const mockGetGameRuleByIdDB = jest.fn();
    const getCurrentPlayerLogic = makeGetCurrentPlayerLogic(mockGetGameRuleByIdDB);

    const result = await getCurrentPlayerLogic(null);

    expect(result.isLeft).toBe(true);
  });

  test("should return Left when gameRule is not found", async () => {
    const mockGetGameRuleByIdDB = jest.fn().mockResolvedValue(null);
    const getCurrentPlayerLogic = makeGetCurrentPlayerLogic(mockGetGameRuleByIdDB);

    const result = await getCurrentPlayerLogic("123");

    expect(result.isLeft).toBe(true);
  });

  test("should return Right with current player when gameRule exists", async () => {
    const mockGameRule = { currentPlayer: "Alice" };
    const mockGetGameRuleByIdDB = jest.fn().mockResolvedValue(mockGameRule);
    const getCurrentPlayerLogic = makeGetCurrentPlayerLogic(mockGetGameRuleByIdDB);

    const result = await getCurrentPlayerLogic("123");

    expect(result.isRight).toBe(true);
    expect(result.value).toEqual({ current_player: "player: Alice" });
  });

});
