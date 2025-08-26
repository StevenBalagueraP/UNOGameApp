import { makeCreateScoreLogic } from "../../../src/domain/logic/score-logic.js";
import { CredentialError } from "../../../src/domain/error/credential-errors.js";
import { ServerError } from "../../../src/domain/error/general-errors.js";
import { jest } from "@jest/globals";

describe("createScoreLogic", () => {
  const data = { points: 100, playerId: 1 }; // ejemplo de score
  const SCORE_REQUIRED_FIELDS = ["points", "playerId"]; // según tu lógica
  const mockValidateData = jest.fn(() => true); // siempre pasa

  it("should return Either.Right when createScoreDB succeeds", async () => {
    const createScoreDB = jest.fn().mockResolvedValue({ id: 1, ...data });
    const createScoreLogic = makeCreateScoreLogic({ createScoreDB, validateData: mockValidateData });

    const result = await createScoreLogic(data);

    expect(createScoreDB).toHaveBeenCalledWith(data);
    expect(result.isRight).toBe(true);
    expect(result.getOrElse(null)).toEqual({ id: 1, ...data });
  });

  it("should return Either.Left with ServerError when createScoreDB returns falsy", async () => {
    const createScoreDB = jest.fn().mockResolvedValue(null);
    const createScoreLogic = makeCreateScoreLogic({ createScoreDB, validateData: mockValidateData });

    const result = await createScoreLogic(data);

    expect(createScoreDB).toHaveBeenCalledWith(data);
    expect(result.isLeft).toBe(true);
    expect(result.fold(
      (err) => err,
      () => null
    )).toEqual(ServerError("Score", data));
  });

  it("should return Either.Left with CredentialError when validation fails", async () => {
    const createScoreDB = jest.fn(); // no se llama
    const invalidValidateData = jest.fn(() => false);
    const createScoreLogic = makeCreateScoreLogic({ createScoreDB, validateData: invalidValidateData });

    const result = await createScoreLogic(data);

    expect(createScoreDB).not.toHaveBeenCalled();
    expect(result.isLeft).toBe(true);
    expect(result.fold(
      (err) => err,
      () => null
    )).toEqual(CredentialError(data));
  });
});
