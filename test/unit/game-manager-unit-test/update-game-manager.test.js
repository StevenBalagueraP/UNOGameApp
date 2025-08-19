import { makeUpdateGameManagerByIdLogic } from "../../../src/domain/logic/game-manager-logic.js";
import { jest } from "@jest/globals";

describe("makeUpdateGameManagerByIdLogic", () => {
  test("should return CredentialError when id is missing or data is invalid", async () => {
    const mockDB = jest.fn(); 
    const updateGameManagerByIdLogic = makeUpdateGameManagerByIdLogic(mockDB);

    const invalidData = { title: "", status: "", maxPlayers: null }; // inválido
    const result = await updateGameManagerByIdLogic(null, invalidData);

    expect(result.isLeft).toBe(true);
    expect(result.value.type).toBe("CredentialError");
    expect(result.value.status).toBe(400);
  });

  test("should return ServerError when update fails", async () => {
    const mockDB = jest.fn().mockResolvedValue(null); 
    const updateGameManagerByIdLogic = makeUpdateGameManagerByIdLogic(mockDB);

    const validData = { title: "Updated Game", status: "active", maxPlayers: 4 };
    const result = await updateGameManagerByIdLogic("123", validData);

    expect(result.isLeft).toBe(true);
    expect(result.value.type).toBe("ServerError");
    expect(result.value.message).toBe("Error creating Game Manager");
    expect(result.value.status).toBe(500);
  });

  test("should return Either.Right when update succeeds", async () => {
    const updatedGameManager = { id: "123", title: "Updated Game", status: "active", maxPlayers: 4 };
    const mockDB = jest.fn().mockResolvedValue(updatedGameManager);
    const updateGameManagerByIdLogic = makeUpdateGameManagerByIdLogic(mockDB);

    const result = await updateGameManagerByIdLogic("123", updatedGameManager);

    expect(result.isRight).toBe(true);
    expect(result.value).toEqual(updatedGameManager);
  });
});
