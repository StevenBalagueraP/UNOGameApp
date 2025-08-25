import { makeCreateScoreLogic } from "../../../src/domain/logic/score-logic.js";
import { jest } from '@jest/globals';

describe("createScoreLogic", () => {
  let createScoreLogic;
  let mockCreateScoreDB;

  beforeEach(() => {
    mockCreateScoreDB = jest.fn();
    createScoreLogic = makeCreateScoreLogic({ createScoreDB: mockCreateScoreDB });
  });

  it("debe devolver Left(CredentialError) si faltan campos requeridos", async () => {
    const invalidData = { points: 100 }; // falta playerId
    const result = await createScoreLogic(invalidData);

    expect(result.isLeft).toBe(true);
    expect(result.value.type).toBe("CredentialError");
    expect(result.value.message).toContain("Missing required fields");
  });

  it("debe devolver Left(ServerError) si falla la creación del score", async () => {
    const validData = { playerId: "player1", points: 100 }; // cumple SCORE_REQUIRED_FIELDS
    mockCreateScoreDB.mockResolvedValue(null); // simulamos fallo en DB

    const result = await createScoreLogic(validData);

    expect(mockCreateScoreDB).toHaveBeenCalledWith(validData);
    expect(result.isLeft).toBe(true);
    expect(result.value.type).toBe("ServerError");
    expect(result.value.message).toContain("Score");
  });

  it("debe devolver Right si el score se crea correctamente", async () => {
    const validData = { playerId: "player1", points: 100 };
    const createdScore = { id: 1, ...validData };
    mockCreateScoreDB.mockResolvedValue(createdScore);

    const result = await createScoreLogic(validData);

    expect(mockCreateScoreDB).toHaveBeenCalledWith(validData);
    expect(result.isRight).toBe(true);
    expect(result.value).toEqual(createdScore);
  });
});
