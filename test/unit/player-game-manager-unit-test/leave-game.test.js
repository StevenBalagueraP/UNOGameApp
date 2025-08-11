import { makeLeaveGameLogic } from '../../../src/domain/logic/player-game-manager-logic.js';
import { jest } from '@jest/globals';

describe('makeLeaveGameLogic', () => {
  let getPlayerGameManagerByIdsDB;
  let getGameRuleByIdDB;
  let deletePlayerGameManagerByIdDB;
  let leaveGameLogic;

  beforeEach(() => {
    getPlayerGameManagerByIdsDB = jest.fn();
    getGameRuleByIdDB = jest.fn();
    deletePlayerGameManagerByIdDB = jest.fn();
    leaveGameLogic = makeLeaveGameLogic(getPlayerGameManagerByIdsDB, getGameRuleByIdDB, deletePlayerGameManagerByIdDB);
    jest.clearAllMocks();
  });

  test('Error si faltan datos requeridos', async () => {
    const result = await leaveGameLogic({ idUser: null, idGameRule: null });
    expect(result).toEqual({
      ok: false,
      status: 400,
      message: "Invalid data provided"
    });
    expect(getPlayerGameManagerByIdsDB).not.toHaveBeenCalled();
    expect(getGameRuleByIdDB).not.toHaveBeenCalled();
    expect(deletePlayerGameManagerByIdDB).not.toHaveBeenCalled();
  });

  test('Error si jugador no está en el juego', async () => {
    getPlayerGameManagerByIdsDB.mockResolvedValue(null);

    const data = { idUser: 1, idGameRule: 10 };
    const result = await leaveGameLogic(data);

    expect(result).toEqual({
      ok: false,
      status: 404,
      message: "Player not found in the game"
    });
    expect(getPlayerGameManagerByIdsDB).toHaveBeenCalledWith(data.idUser, data.idGameRule);
    expect(getGameRuleByIdDB).not.toHaveBeenCalled();
    expect(deletePlayerGameManagerByIdDB).not.toHaveBeenCalled();
  });

  test('Error si regla de juego no encontrada', async () => {
    const fakePlayer = { idUser: 1, idGameRule: 10 };
    getPlayerGameManagerByIdsDB.mockResolvedValue(fakePlayer);
    getGameRuleByIdDB.mockResolvedValue(null);

    const data = { idUser: 1, idGameRule: 10 };
    const result = await leaveGameLogic(data);

    expect(result).toEqual({
      ok: false,
      status: 404,
      message: `Game Rule with id ${data.idGameRule} not found`
    });
    expect(getGameRuleByIdDB).toHaveBeenCalledWith(data.idGameRule);
    expect(deletePlayerGameManagerByIdDB).not.toHaveBeenCalled();
  });

  test('Error si usuario no está registrado o juego no está en progreso', async () => {
    const fakePlayer = { idUser: 2, idGameRule: 10 };
    const fakeGameRule = { idGameManager: 1, status: "WAITING" };
    getPlayerGameManagerByIdsDB.mockResolvedValue(fakePlayer);
    getGameRuleByIdDB.mockResolvedValue(fakeGameRule);

    const data = { idUser: 1, idGameRule: 10 }; 
    const result = await leaveGameLogic(data);

    expect(result).toEqual({
      ok: false,
      status: 403,
      message: "Player cannot leave the game"
    });
    expect(deletePlayerGameManagerByIdDB).not.toHaveBeenCalled();
  });

  test('Error si falla eliminar jugador del juego', async () => {
    const fakePlayer = { idUser: 1, idGameRule: 10 };
    const fakeGameRule = { idGameManager: 1, status: "IN PROGRESS" };
    getPlayerGameManagerByIdsDB.mockResolvedValue(fakePlayer);
    getGameRuleByIdDB.mockResolvedValue(fakeGameRule);
    deletePlayerGameManagerByIdDB.mockResolvedValue(null);

    const data = { idUser: 1, idGameRule: 10 };
    const result = await leaveGameLogic(data);

    expect(result).toEqual({
      ok: false,
      status: 500,
      message: "Failed to remove player from the game"
    });
    expect(deletePlayerGameManagerByIdDB).toHaveBeenCalledWith(data.idUser);
  });

  test('Éxito al eliminar jugador del juego', async () => {
    const fakePlayer = { idUser: 1, idGameRule: 10 };
    const fakeGameRule = { idGameManager: 1, status: "IN PROGRESS" };
    getPlayerGameManagerByIdsDB.mockResolvedValue(fakePlayer);
    getGameRuleByIdDB.mockResolvedValue(fakeGameRule);
    deletePlayerGameManagerByIdDB.mockResolvedValue(true);

    const data = { idUser: 1, idGameRule: 10 };
    const result = await leaveGameLogic(data);

    expect(result).toEqual({
      ok: true,
      message: "Player left the game successfully"
    });
    expect(deletePlayerGameManagerByIdDB).toHaveBeenCalledWith(data.idUser);
  });
});
