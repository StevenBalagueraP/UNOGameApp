import { makeLeaveGameLogic } from '../../../src/domain/logic/player-game-manager-logic.js';
import { jest } from '@jest/globals';
import { NotFoundError } from "../../../src/domain/error/general-errors.js";
import { PlayerCannotLeaveGameError } from "../../../src/domain/error/player-game-manager-error.js";
const mockGetPlayerGameManagerByIdsDB = jest.fn();
const mockGetGameRuleByIdDB = jest.fn();
const mockDeletePlayerGameManagerByIdDB = jest.fn();

const leaveGameLogic = makeLeaveGameLogic(
  mockGetPlayerGameManagerByIdsDB,
  mockGetGameRuleByIdDB,
  mockDeletePlayerGameManagerByIdDB
);

const validData = {
  idGameRule: "game-1",
  idUser: "user-1"
};

describe("leaveGameLogic", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("debe devolver Left(CredentialError) si falta algún campo requerido", async () => {
    const data = { idUser: "user-1" }; // Falta idGameRule
    const result = await leaveGameLogic(data);

    expect(result.isLeft).toBe(true);
    expect(result.value.type).toBe('CredentialError');
    expect(result.value.message).toBe('Missing required fields');
    expect(result.value.value).toEqual(data);
  });

  test("debe devolver Left(NotFoundError) si el jugador no existe", async () => {
    mockGetPlayerGameManagerByIdsDB.mockResolvedValue(null);

    const result = await leaveGameLogic(validData);
    expect(result.isLeft).toBe(true);
    expect(result.value).toEqual(NotFoundError("player", validData.idUser));
  });

  test("debe devolver Left(NotFoundError) si la regla de juego no existe", async () => {
    mockGetPlayerGameManagerByIdsDB.mockResolvedValue({ idUser: validData.idUser, idGameRule: validData.idGameRule });
    mockGetGameRuleByIdDB.mockResolvedValue(null);

    const result = await leaveGameLogic(validData);
    expect(result.isLeft).toBe(true);
    expect(result.value).toEqual(NotFoundError("Game Rule", validData.idGameRule));
  });

  test("debe devolver Left(PlayerCannotLeaveGameError) si el usuario no puede salir o juego no está en progreso", async () => {
    mockGetPlayerGameManagerByIdsDB.mockResolvedValue({ idUser: validData.idUser, idGameRule: validData.idGameRule });
    mockGetGameRuleByIdDB.mockResolvedValue({ status: "FINISHED" });

    const result = await leaveGameLogic(validData);
    expect(result.isLeft).toBe(true);
    expect(result.value).toEqual(PlayerCannotLeaveGameError(validData.idUser));
  });

  test("debe devolver Left(ServerError) si falla la eliminación del jugador", async () => {
    mockGetPlayerGameManagerByIdsDB.mockResolvedValue({ idUser: validData.idUser, idGameRule: validData.idGameRule });
    mockGetGameRuleByIdDB.mockResolvedValue({ status: "IN PROGRESS" });
    mockDeletePlayerGameManagerByIdDB.mockResolvedValue(null);

    const result = await leaveGameLogic(validData);
    expect(result.isLeft).toBe(true);
    expect(result.value).toEqual(expect.objectContaining({ message: expect.stringContaining("Player") }));
  });

  test("debe devolver Right si el jugador sale correctamente del juego", async () => {
    mockGetPlayerGameManagerByIdsDB.mockResolvedValue({ idUser: validData.idUser, idGameRule: validData.idGameRule });
    mockGetGameRuleByIdDB.mockResolvedValue({ status: "IN PROGRESS" });
    mockDeletePlayerGameManagerByIdDB.mockResolvedValue(true);

    const result = await leaveGameLogic(validData);
    expect(result.isRight).toBe(true);
    expect(result.value).toBe("Player left the game successfully");
  });
});
