import { makeUpdateScoreByIdLogic } from "../../../src/domain/logic/score-logic.js";
import { ServerError } from "../../../src/domain/error/general-errors.js";
import { jest } from "@jest/globals";

describe("updateScoreByIdLogic", () => {
  const id = 1;
  const data = { points: 100 };
  const mockValidateData = () => true; 

  it("should return Either.Right when updateScoreById succeeds", async () => {
    const updateScoreById = jest.fn().mockResolvedValue({ id, ...data });
    const updateScoreByIdLogic = makeUpdateScoreByIdLogic({ updateScoreById, validateData: mockValidateData });

    const result = await updateScoreByIdLogic(id, data);

    expect(updateScoreById).toHaveBeenCalledWith(id, data);
    expect(result.isRight).toBe(true);
    expect(result.getOrElse(null)).toEqual({ id, ...data });
  });

  it("should return Either.Left with ServerError when updateScoreById returns falsy", async () => {
    const updateScoreById = jest.fn().mockResolvedValue(null);
    const updateScoreByIdLogic = makeUpdateScoreByIdLogic({ updateScoreById, validateData: mockValidateData });

    const result = await updateScoreByIdLogic(id, data);

    expect(updateScoreById).toHaveBeenCalledWith(id, data);
    expect(result.isLeft).toBe(true);
    expect(result.fold(
      (err) => err,
      () => null
    )).toEqual(ServerError("Score", { id, ...data }));
  });
});
