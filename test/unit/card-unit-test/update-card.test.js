import { jest } from '@jest/globals';
import { makeUpdateCardLogic } from "../../../src/domain/logic/card-logic.js";
import { CredentialError } from "../../../src/domain/error/credential-errors.js";
import { ServerError } from "../../../src/domain/error/general-errors.js";
import { Either } from '../../../src/domain/logic/monad-logic.js';

describe("makeUpdateCardLogic", () => {
  const mockUpdateCardById = jest.fn();
  const updateCardLogic = makeUpdateCardLogic({ updateCardById: mockUpdateCardById });

  const validData = { color: "red", value: 1 };
  const fakeCard = { id: "card1", ...validData };

  beforeEach(() => jest.clearAllMocks());

  test("returns CredentialError if id or data is invalid", async () => {
    const result = await updateCardLogic(null, {});
    expect(result.isLeft).toBe(true);
    expect(result.value).toEqual(CredentialError({ id: null, data: {} }));
    expect(mockUpdateCardById).not.toHaveBeenCalled();
  });
});
