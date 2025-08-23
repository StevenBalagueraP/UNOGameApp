import { makeJoinPlayerToTheGameLogic } from '../../../src/domain/logic/player-game-manager-logic.js';
import { jest } from '@jest/globals';
import { NotFoundError, AlreadyExist } from "../../../src/domain/error/general-errors.js";

const mockCreatePlayerGameManagerDB = jest.fn();
const mockGetGameRuleByIdDB = jest.fn();
const mockGetPlayerGameManagerByIdsDB = jest.fn();

const joinPlayerToTheGameLogic = makeJoinPlayerToTheGameLogic(
  mockCreatePlayerGameManagerDB, 
  mockGetGameRuleByIdDB, 
  mockGetPlayerGameManagerByIdsDB
);

const validData = {
  idGameRule: "game-1",
  idUser: "user-1",
  user: "Player1"
};

describe("JoinPlayerToTheGameLogic", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("debe devolver Left(CredentialError) si falta algún campo requerido", async () => {
    const data = { idUser: "user-1" }; // Falta idGameRule
    const result = await joinPlayerToTheGameLogic(data);

    expect(result.isLeft).toBe(true);
    expect(result.value.type).toBe('CredentialError');
    expect(result.value.message).toBe('Missing required fields');
    expect(result.value.value).toEqual(data);
  });

  test("debe devolver Left(NotFoundError) si la regla de juego no existe", async () => {
    mockGetGameRuleByIdDB.mockResolvedValue(null);

    const result = await joinPlayerToTheGameLogic(validData);
    expect(result.isLeft).toBe(true);
    expect(result.value).toEqual(NotFoundError("Game Rule", validData.idGameRule));
  });

  test("debe devolver Left(AlreadyExist) si el jugador ya está en el juego", async () => {
    mockGetGameRuleByIdDB.mockResolvedValue({ idUser: "creator", status: "IN PROGRESS" });
    mockGetPlayerGameManagerByIdsDB.mockResolvedValue({ idUser: validData.idUser, idGameRule: validData.idGameRule });

    const result = await joinPlayerToTheGameLogic(validData);
    expect(result.isLeft).toBe(true);
    expect(result.value).toEqual(AlreadyExist("Player", validData.user));
  });

  test("debe devolver Left(ServerError) si falla la creación del jugador", async () => {
    mockGetGameRuleByIdDB.mockResolvedValue({ idUser: "creator", status: "IN PROGRESS" });
    mockGetPlayerGameManagerByIdsDB.mockResolvedValue(null);
    mockCreatePlayerGameManagerDB.mockResolvedValue(null);

    const result = await joinPlayerToTheGameLogic(validData);
    expect(result.isLeft).toBe(true);
    expect(result.value).toEqual(expect.objectContaining({ message: expect.stringContaining("Game Rule") }));
  });

  test("debe devolver Right si el jugador se une correctamente", async () => {
    mockGetGameRuleByIdDB.mockResolvedValue({ idUser: "creator", status: "IN PROGRESS" });
    mockGetPlayerGameManagerByIdsDB.mockResolvedValue(null);
    mockCreatePlayerGameManagerDB.mockResolvedValue({ idUser: validData.idUser, idGameRule: validData.idGameRule });

    const result = await joinPlayerToTheGameLogic(validData);
    expect(result.isRight).toBe(true);
    expect(result.value).toBe("Player joined the game successfully");
  });
});
