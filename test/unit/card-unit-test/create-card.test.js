import { jest } from '@jest/globals';
import { CARD_REQUIRED_FIELDS } from "../../../src/domain/constants/required-fields.js";

const mockValidateData = jest.fn();
const mockCreateCardDB = jest.fn();

// sobreescribimos validateData solo en este test
jest.unstable_mockModule("../../../src/domain/logic/validateData.js", () => ({
  validateData: mockValidateData,
}));

describe("makeCreateCardLogic", () => {
  let createCardLogic;

  beforeEach(async () => {
    jest.resetModules(); // limpia los imports entre tests
    const { makeCreateCardLogic } = await import("../../../src/domain/logic/card-logic.js");
    createCardLogic = makeCreateCardLogic({ createCardDB: mockCreateCardDB });
  });

  test("falla si faltan campos requeridos", async () => {
    mockValidateData.mockReturnValue(false);
    const result = await createCardLogic({ color: "red" });

    expect(result.isLeft).toBe(true);
    expect(mockValidateData).toHaveBeenCalledWith({ color: "red" }, CARD_REQUIRED_FIELDS);
  });

  test("falla si createCardDB devuelve null", async () => {
    mockValidateData.mockReturnValue(true);
    mockCreateCardDB.mockResolvedValue(null);

    const result = await createCardLogic({ color: "red", value: "7", idGameManager: "1" });

    expect(result.isLeft).toBe(true);
    expect(mockCreateCardDB).toHaveBeenCalled();
  });

  test("devuelve Right si la card se crea correctamente", async () => {
    const fakeCard = { id: "c1", color: "red", value: "7", idGameManager: "1" };
    mockValidateData.mockReturnValue(true);
    mockCreateCardDB.mockResolvedValue(fakeCard);

    const result = await createCardLogic(fakeCard);

    expect(result.isRight).toBe(true);
    expect(result.value).toEqual(fakeCard);
  });
});
