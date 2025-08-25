import { makeDeleteScoreByIdLogic } from "../../../src/domain/logic/score-logic.js";
import { jest } from "@jest/globals";

describe("deleteScoreByIdLogic", () => {
  let getScoreByIdDB;
  let deleteScoreById;
  let deleteScoreLogic;

  beforeEach(() => {
    getScoreByIdDB = jest.fn();
    deleteScoreById = jest.fn();
    deleteScoreLogic = makeDeleteScoreByIdLogic({ getScoreByIdDB, deleteScoreById });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("should return Left(CredentialError) if id is not provided", async () => {
    const result = await deleteScoreLogic(null);

    expect(result.isLeft).toBe(true);
    expect(result.value.type).toBe("CredentialError");
    expect(result.value.status).toBe(400);
  });

  it("should return Left(NotFoundError) if score does not exist", async () => {
    getScoreByIdDB.mockResolvedValue(null);

    const result = await deleteScoreLogic("score1");

    expect(getScoreByIdDB).toHaveBeenCalledWith("score1");
    expect(result.isLeft).toBe(true);
    expect(result.value.type).toBe("NotFoundError");
  });

  it("should return Right if score is deleted successfully", async () => {
    const score = { id: "score1", points: 100, playerId: "player1" };
    getScoreByIdDB.mockResolvedValue(score);
    deleteScoreById.mockResolvedValue(true);

    const result = await deleteScoreLogic("score1");

    expect(getScoreByIdDB).toHaveBeenCalledWith("score1");
    expect(deleteScoreById).toHaveBeenCalledWith("score1");
    expect(result.isRight).toBe(true);
    expect(result.value).toEqual({ message: "Score deleted successfully" });
  });
});
