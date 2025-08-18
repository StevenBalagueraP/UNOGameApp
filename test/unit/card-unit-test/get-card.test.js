import { jest } from '@jest/globals';
import { makeGetCardByIdLogic } from "../../../src/domain/logic/card-logic.js";
import { NotFoundError } from "../../../src/domain/error/general-errors.js";
import { CredentialError } from "../../../src/domain/error/credential-errors.js";

describe("makeGetCardByIdLogic", () => {
  let getCardByIdLogic;
  let getCardByIdDB;

  beforeEach(() => {
    getCardByIdDB = jest.fn(); // mock de la DB
    getCardByIdLogic = makeGetCardByIdLogic({ getCardByIdDB });
  });

  test("❌ retorna CredentialError si no se pasa id", async () => {
    const result = await getCardByIdLogic(null);

    expect(result.isLeft).toBe(true);
    expect(result.value).toEqual(CredentialError({ id: null }));
    expect(getCardByIdDB).not.toHaveBeenCalled();
  });

  test("❌ retorna NotFoundError si la card no existe", async () => {
    getCardByIdDB.mockResolvedValue(null);

    const result = await getCardByIdLogic("123");

    expect(result.isLeft).toBe(true);
    expect(result.value).toEqual(NotFoundError("Card", "123"));
    expect(getCardByIdDB).toHaveBeenCalledWith("123");
  });

  test("✅ retorna la card si existe", async () => {
    const mockCard = { id: "123", color: "red", value: "5" };
    getCardByIdDB.mockResolvedValue(mockCard);

    const result = await getCardByIdLogic("123");

    expect(result.isRight).toBe(true);
    expect(result.value).toEqual(mockCard);
    expect(getCardByIdDB).toHaveBeenCalledWith("123");
  });
});
