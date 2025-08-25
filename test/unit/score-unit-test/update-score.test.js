import { makeUpdateScoreByIdLogic } from "../../../src/domain/logic/score-logic.js";
import { jest } from "@jest/globals";

describe("updateScoreByIdLogic", () => {
  let updateScoreById;
  let updateLogic;

  beforeEach(() => {
    updateScoreById = jest.fn();
    updateLogic = makeUpdateScoreByIdLogic({ updateScoreById });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("should return Left(CredentialError) if id is not provided", async () => {
    const data = { points: 100, playerId: "player1" };
    const result = await updateLogic(null, data);

    expect(result.isLeft).toBe(true);
    expect(result.value.type).toBe("CredentialError");
  });

  it("should return Left(ServerError) if updateScoreById returns null", async () => {
    const data = { points: 100, playerId: "player1" };
    updateScoreById.mockResolvedValue(null);

    const result = await updateLogic("score1", data);

    expect(updateScoreById).toHaveBeenCalledWith("score1", data);
    expect(result.isLeft).toBe(true);
    expect(result.value.type).toBe("ServerError");
  });

  it("should return Right with updated score if updateScoreById succeeds", async () => {
    const data = { points: 150, playerId: "player1" };
    const updatedScore = { id: "score1", ...data };
    updateScoreById.mockResolvedValue(updatedScore);

    const result = await updateLogic("score1", data);

    expect(updateScoreById).toHaveBeenCalledWith("score1", data);
    expect(result.isRight).toBe(true);
    expect(result.value).toEqual(updatedScore);
  });
});
