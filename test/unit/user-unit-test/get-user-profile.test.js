import { makeGetUserByIdLogic } from "../../../src/domain/logic/user-logic.js";
import { UserNotFoundError } from "../../../src/domain/error/auth-users-errors";
import { TokenMissingError } from "../../../src/domain/error/token-errors.js";
import { jest } from "@jest/globals";

describe("getUserByIdLogic", () => {
  const id = 1;
  const mockUser = { id, name: "Steven" };

  it("should return Either.Right when user is found", async () => {
    const getUserByIdDB = jest.fn().mockResolvedValue(mockUser);
    const getUserByIdLogic = makeGetUserByIdLogic({ getUserByIdDB });

    const result = await getUserByIdLogic(id);

    expect(getUserByIdDB).toHaveBeenCalledWith(id);
    expect(result.isRight).toBe(true);
    expect(result.getOrElse(null)).toEqual(mockUser);
  });

  it("should return Either.Left with UserNotFoundError when user is not found", async () => {
    const getUserByIdDB = jest.fn().mockResolvedValue(null);
    const getUserByIdLogic = makeGetUserByIdLogic({ getUserByIdDB });

    const result = await getUserByIdLogic(id);

    expect(getUserByIdDB).toHaveBeenCalledWith(id);
    expect(result.isLeft).toBe(true);
    expect(result.fold(
      (err) => err,
      () => null
    )).toEqual(UserNotFoundError(id));
  });

  it("should return Either.Left with TokenMissingError when id is missing", async () => {
    const getUserByIdDB = jest.fn();
    const getUserByIdLogic = makeGetUserByIdLogic({ getUserByIdDB });

    const result = await getUserByIdLogic(null);

    expect(getUserByIdDB).not.toHaveBeenCalled();
    expect(result.isLeft).toBe(true);
    expect(result.fold(
      (err) => err,
      () => null
    )).toEqual(TokenMissingError());
  });
});
