import { makeGetGameStatusLogic } from "../../../src/domain/logic/game-rule-logic.js";
import { NotFoundError } from "../../../src/domain/error/general-errors.js";
import { CredentialError } from "../../../src/domain/error/credential-errors.js";
import { jest } from '@jest/globals';

const mockGetGameRuleByIdDB = jest.fn();
const getGameStatusLogic = makeGetGameStatusLogic(mockGetGameRuleByIdDB);

describe("getGameStatusLogic", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("should return CredentialError if idGameRule is missing", async () => {
    const result = await getGameStatusLogic(null);

    expect(result.isLeft).toBe(true);
    expect(result.value).toEqual(CredentialError(null));
    expect(mockGetGameRuleByIdDB).not.toHaveBeenCalled();
  });

  test("should return NotFoundError if game rule does not exist", async () => {
    mockGetGameRuleByIdDB.mockResolvedValueOnce(null);

    const result = await getGameStatusLogic("invalid-id");

    expect(result.isLeft).toBe(true);
    expect(result.value).toEqual(NotFoundError("Game Rule", "invalid-id"));
    expect(mockGetGameRuleByIdDB).toHaveBeenCalledWith("invalid-id");
  });

  test("should return game status if game rule exists", async () => {
    const mockGameRule = { idGameRule: "rule-123", status: "active" };
    mockGetGameRuleByIdDB.mockResolvedValueOnce(mockGameRule);

    const result = await getGameStatusLogic("rule-123");

    expect(result.isRight).toBe(true);
    expect(result.value).toEqual({ idGame: "rule-123", status: "active" });
    expect(mockGetGameRuleByIdDB).toHaveBeenCalledWith("rule-123");
  });
});
