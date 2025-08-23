import { makeStartGameLogic } from '../../../src/domain/logic/player-game-manager-logic.js';
import { jest } from '@jest/globals';
import { NotFoundError } from "../../../src/domain/error/general-errors.js";
import { GameCannotBeStartedError } from "../../../src/domain/error/player-game-manager-error.js";

// Mocks de la DB
const mockGetGameManagerByIdDB = jest.fn();
const mockGetGameRuleByIdDB = jest.fn();
const mockPatchStatusGameRuleDB = jest.fn();

const startGameLogic = makeStartGameLogic(
  mockGetGameManagerByIdDB,
  mockGetGameRuleByIdDB,
  mockPatchStatusGameRuleDB
);

const validData = {
  idGameRule: "game-1",
  idUser: "user-1"
};

describe("startGameLogic", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("debe devolver Left(CredentialError) si falta idGameRule", async () => {
    const data = { idUser: "user-1" }; // Falta idGameRule
    const result = await startGameLogic(data);

    expect(result.isLeft).toBe(true);
    expect(result.value.type).toBe('CredentialError');
    expect(result.value.message).toBe('Missing required fields');
    expect(result.value.value).toEqual(data);
  });

  test("debe devolver Left(NotFoundError) si la regla de juego no existe", async () => {
    mockGetGameRuleByIdDB.mockResolvedValue(null);

    const result = await startGameLogic(validData);
    expect(result.isLeft).toBe(true);
    expect(result.value).toEqual(NotFoundError("Game Rule", validData.idGameRule));
  });

  test("debe devolver Left(GameCannotBeStartedError) si no es creador o no está WAITING", async () => {
    mockGetGameRuleByIdDB.mockResolvedValue({ idUser: "otro-user", status: "WAITING" });

    const result = await startGameLogic(validData);
    expect(result.isLeft).toBe(true);
    expect(result.value).toEqual(GameCannotBeStartedError(validData.idGameRule));
  });

  test("debe devolver Left(ServerError) si falla la actualización de estado", async () => {
    mockGetGameRuleByIdDB.mockResolvedValue({ idUser: validData.idUser, status: "WAITING", idGameManager: "gm-1" });
    mockGetGameManagerByIdDB.mockResolvedValue({ id: "gm-1" });
    mockPatchStatusGameRuleDB.mockResolvedValue(null);

    const result = await startGameLogic(validData);
    expect(result.isLeft).toBe(true);
    expect(result.value).toEqual(expect.objectContaining({ message: expect.stringContaining("Game Rule") }));
  });

  test("debe devolver Right si el juego se inicia correctamente", async () => {
    mockGetGameRuleByIdDB.mockResolvedValue({ idUser: validData.idUser, status: "WAITING", idGameManager: "gm-1" });
    mockGetGameManagerByIdDB.mockResolvedValue({ id: "gm-1" });
    mockPatchStatusGameRuleDB.mockResolvedValue(true);

    const result = await startGameLogic(validData);
    expect(result.isRight).toBe(true);
    expect(result.value).toBe("Game started successfully");
  });
});
