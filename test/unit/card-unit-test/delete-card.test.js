import { jest } from '@jest/globals';
import { makeDeleteCardLogic } from "../../../src/domain/logic/card-logic.js";
import { CredentialError } from "../../../src/domain/error/credential-errors.js";
import { NotFoundError } from "../../../src/domain/error/general-errors.js";
import { Either } from '../../../src/domain/logic/monad-logic.js';

describe("makeDeleteCardLogic", () => {
  const mockDeleteCardById = jest.fn();
  const mockGetCardByIdDB = jest.fn();
  const deleteCardLogic = makeDeleteCardLogic({
    deleteCardById: mockDeleteCardById,
    getCardByIdDB: mockGetCardByIdDB
  });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("should return CredentialError if id is missing", async () => {
    const result = await deleteCardLogic(null);

    expect(result.isLeft).toBe(true);
    expect(result.value).toEqual(CredentialError({ id: null }));
    expect(mockGetCardByIdDB).not.toHaveBeenCalled();
    expect(mockDeleteCardById).not.toHaveBeenCalled();
  });

  test("should return NotFoundError if card does not exist", async () => {
    mockGetCardByIdDB.mockResolvedValue(null);

    const result = await deleteCardLogic("card1");

    expect(result.isLeft).toBe(true);
    expect(result.value).toEqual(NotFoundError("Card", "card1"));
    expect(mockDeleteCardById).not.toHaveBeenCalled();
  });

  test("should delete card successfully if card exists", async () => {
    mockGetCardByIdDB.mockResolvedValue({ id: "card1" });
    mockDeleteCardById.mockResolvedValue();

    const result = await deleteCardLogic("card1");

    expect(result.isRight).toBe(true);
    expect(result.value).toBe("Card deleted successfully");
    expect(mockDeleteCardById).toHaveBeenCalledWith("card1");
  });
});
