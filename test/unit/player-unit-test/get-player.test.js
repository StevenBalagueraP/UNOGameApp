import { makeGetPlayerByIdLogic } from "../../../src/domain/logic/player-logic.js";
import { jest } from "@jest/globals";

describe("getPlayerByIdLogic", () => {
  let getPlayerByIdDB;
  let getLogic;

  beforeEach(() => {
    getPlayerByIdDB = jest.fn();
    getLogic = makeGetPlayerByIdLogic({ getPlayerByIdDB });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test("should return Left if id is not provided", async () => {
    const result = await getLogic(null);

    expect(result.isLeft).toBe(true);
    expect(result.value.type).toBe("CredentialError");
    expect(result.value.status).toBe(400);
  });

  test("should return Left if player does not exist", async () => {
    getPlayerByIdDB.mockResolvedValue(null);

    const result = await getLogic("player1");

    expect(getPlayerByIdDB).toHaveBeenCalledWith("player1");
    expect(result.isLeft).toBe(true);
    expect(result.value.type).toBe("NotFoundError");
  });

  test("should return Right with player if exists", async () => {
    const player = { id: "player1", name: "John", age: 25, email: "john@example.com" };
    getPlayerByIdDB.mockResolvedValue(player);

    const result = await getLogic("player1");

    expect(getPlayerByIdDB).toHaveBeenCalledWith("player1");
    expect(result.isRight).toBe(true);
    expect(result.value).toEqual(player);
  });
});
