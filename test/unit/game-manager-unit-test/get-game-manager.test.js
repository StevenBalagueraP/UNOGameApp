import { makeGetGameManagerByIdLogic } from '../../../src/domain/logic/game-manager-logic.js';
import { jest } from '@jest/globals';

describe("makeGetGameManagerByIdLogic", () => {
  test("should return CredentialError when id is missing", async () => {
    const mockDB = jest.fn(); 
    const getGameManagerByIdLogic = makeGetGameManagerByIdLogic(mockDB);

    const result = await getGameManagerByIdLogic(null);

    expect(result.isLeft).toBe(true);
    expect(result.value.type).toBe("CredentialError");
    expect(result.value.status).toBe(400);
  });

  test("should return NotFoundError when game manager not found", async () => {
    const mockDB = jest.fn().mockResolvedValue(null); 
    const getGameManagerByIdLogic = makeGetGameManagerByIdLogic(mockDB);

    const result = await getGameManagerByIdLogic("123");

    expect(result.isLeft).toBe(true);
    expect(result.value.type).toBe("NotFoundError");
    expect(result.value.message).toBe("Game Manager not found");
    expect(result.value.status).toBe(404);
  });

  test("should return Either.Right when game manager exists", async () => {
    const mockGameManager = { id: "123", title: "Test Game", status: "active", maxPlayers: 4 };
    const mockDB = jest.fn().mockResolvedValue(mockGameManager);
    const getGameManagerByIdLogic = makeGetGameManagerByIdLogic(mockDB);

    const result = await getGameManagerByIdLogic("123");

    expect(result.isRight).toBe(true);
    expect(result.value).toEqual(mockGameManager);
  });
});
