import { makeDeleteGameManagerByIdLogic } from "../../../src/domain/logic/game-manager-logic.js";
import { jest } from "@jest/globals";

describe("makeDeleteGameManagerByIdLogic", () => {
  test("should return CredentialError when id is missing", async () => {
    const mockDelete = jest.fn();
    const mockGetById = jest.fn();
    const deleteGameManagerByIdLogic = makeDeleteGameManagerByIdLogic(mockDelete, mockGetById);

    const result = await deleteGameManagerByIdLogic(null);

    expect(result.isLeft).toBe(true);
    expect(result.value.type).toBe("CredentialError");
    expect(result.value.status).toBe(400);
  });

  test("should return NotFoundError when game manager does not exist", async () => {
    const mockDelete = jest.fn();
    const mockGetById = jest.fn().mockResolvedValue(null);
    const deleteGameManagerByIdLogic = makeDeleteGameManagerByIdLogic(mockDelete, mockGetById);

    const result = await deleteGameManagerByIdLogic("123");

    expect(result.isLeft).toBe(true);
    expect(result.value.type).toBe("NotFoundError");
    expect(result.value.message).toBe("Game Manager not found");
    expect(result.value.status).toBe(404);
  });

  test("should return Either.Right when game manager is deleted successfully", async () => {
    const mockDelete = jest.fn().mockResolvedValue();
    const mockGetById = jest.fn().mockResolvedValue({ id: "123" });
    const deleteGameManagerByIdLogic = makeDeleteGameManagerByIdLogic(mockDelete, mockGetById);

    const result = await deleteGameManagerByIdLogic("123");

    expect(result.isRight).toBe(true);
    expect(result.value).toBe("Game Manager deleted successfully");
  });
});

