import { makeGetScoreByIdLogic } from "../../../src/domain/logic/score-logic.js";
import { jest } from "@jest/globals";

describe("getScoreByIdLogic", () => {
  let getScoreByIdDB;
  let getScoreLogic;

  beforeEach(() => {
    getScoreByIdDB = jest.fn();
    getScoreLogic = makeGetScoreByIdLogic({ getScoreByIdDB });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("should return Left(CredentialError) if id is not provided", async () => {
    const result = await getScoreLogic(null);

    expect(result.isLeft).toBe(true);
    expect(result.value.type).toBe("CredentialError");
    expect(result.value.status).toBe(400);
  });

  it("should return Left(NotFoundError) if score does not exist", async () => {
    getScoreByIdDB.mockResolvedValue(null);

    const result = await getScoreLogic("score1");

    expect(getScoreByIdDB).toHaveBeenCalledWith("score1");
    expect(result.isLeft).toBe(true);
    expect(result.value.type).toBe("NotFoundError");
  });

  it("should return Right with score if it exists", async () => {
    const score = { id: "score1", points: 100, playerId: "player1" };
    getScoreByIdDB.mockResolvedValue(score);

    const result = await getScoreLogic("score1");

    expect(getScoreByIdDB).toHaveBeenCalledWith("score1");
    expect(result.isRight).toBe(true);
    expect(result.value).toEqual(score);
  });
});
