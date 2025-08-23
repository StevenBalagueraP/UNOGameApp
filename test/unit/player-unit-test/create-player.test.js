import { makeCreatePlayerLogic } from "../../../src/domain/logic/player-logic.js";
import { jest } from '@jest/globals';

describe("createPlayerLogic", () => {
  let createPlayerLogic;
  let mockCreatePlayerDB;

  beforeEach(() => {
    mockCreatePlayerDB = jest.fn();
    createPlayerLogic = makeCreatePlayerLogic({ createPlayerDB: mockCreatePlayerDB });
  });

  it("debe devolver Left(CredentialError) si faltan campos requeridos", async () => {
    const invalidData = { name: "Player One" };
    const result = await createPlayerLogic(invalidData);

    expect(result.isLeft).toBe(true);
    expect(result.value.type).toBe("CredentialError");
    expect(result.value.message).toContain("Missing required fields");
  });

  it("debe devolver Left(ServerError) si falla la creación del jugador", async () => {
    const validData = { name: "Player One", age: 25, email: "player1@example.com" };
    mockCreatePlayerDB.mockResolvedValue(null);

    const result = await createPlayerLogic(validData);

    expect(result.isLeft).toBe(true);
    expect(result.value.type).toBe("ServerError");
    expect(result.value.message).toContain("Player");
  });

  it("debe devolver Right si el jugador se crea correctamente", async () => {
    const validData = { name: "Player One", age: 25, email: "player1@example.com" };
    const createdPlayer = { id: 1, ...validData };

    mockCreatePlayerDB.mockResolvedValue(createdPlayer);

    const result = await createPlayerLogic(validData);

    expect(result.isRight).toBe(true);
    expect(result.value).toEqual(createdPlayer);
  });
});
