import { makeStartGameLogic } from '../../../src/domain/logic/player-game-manager-logic';
import { jest } from '@jest/globals';

describe('makeStartGameLogic', () => {
  let getGameManagerByIdDB;
  let getGameRuleByIdDB;
  let patchStatusGameRuleDB;
  let startGame;

  beforeEach(() => {
    getGameManagerByIdDB = jest.fn();
    getGameRuleByIdDB = jest.fn();
    patchStatusGameRuleDB = jest.fn();
    startGame = makeStartGameLogic(getGameManagerByIdDB, getGameRuleByIdDB, patchStatusGameRuleDB);
  });

  test('400 si no se pasa idGameRule', async () => {
    const data = {};
    const result = await startGame(data);

    expect(result).toEqual({
      ok: false,
      status: 400,
      message: "Invalid data provided"
    });
    expect(getGameRuleByIdDB).not.toHaveBeenCalled();
    expect(getGameManagerByIdDB).not.toHaveBeenCalled();
    expect(patchStatusGameRuleDB).not.toHaveBeenCalled();
  });

  test('404 si no existe la regla de juego', async () => {
    getGameRuleByIdDB.mockResolvedValue(null);

    const data = { idGameRule: 1 };
    const result = await startGame(data);

    expect(result).toEqual({
      ok: false,
      status: 404,
      message: "Game Rule with id 1 not found"
    });
    expect(getGameRuleByIdDB).toHaveBeenCalledWith(1);
    expect(getGameManagerByIdDB).not.toHaveBeenCalled();
    expect(patchStatusGameRuleDB).not.toHaveBeenCalled();
  });

  test('403 si el usuario no es creador o el juego no está en WAITING', async () => {
    getGameRuleByIdDB.mockResolvedValue({ idGameManager: 10, idUser: 2, status: "WAITING" });

    const data1 = { idGameRule: 1, idUser: 3 };
    const result1 = await startGame(data1);

    expect(result1).toEqual({
      ok: false,
      status: 403,
      message: "Game cannot be started"
    });

    getGameRuleByIdDB.mockResolvedValue({ idGameManager: 10, idUser: 3, status: "IN PROGRESS" });
    const data2 = { idGameRule: 1, idUser: 3 };
    const result2 = await startGame(data2);

    expect(result2).toEqual({
      ok: false,
      status: 403,
      message: "Game cannot be started"
    });

    expect(getGameRuleByIdDB).toHaveBeenCalledTimes(2);
    expect(getGameManagerByIdDB).not.toHaveBeenCalled();
    expect(patchStatusGameRuleDB).not.toHaveBeenCalled();
  });

  test('500 si falla la actualización del status', async () => {
    getGameRuleByIdDB.mockResolvedValue({ idGameManager: 10, idUser: 3, status: "WAITING" });
    getGameManagerByIdDB.mockResolvedValue({ idGameManager: 10 });
    patchStatusGameRuleDB.mockResolvedValue(null);

    const data = { idGameRule: 1, idUser: 3 };
    const result = await startGame(data);

    expect(result).toEqual({
      ok: false,
      status: 500,
      message: "Failed to update game rule status"
    });

    expect(getGameRuleByIdDB).toHaveBeenCalledWith(1);
    expect(getGameManagerByIdDB).toHaveBeenCalledWith(10);
    expect(patchStatusGameRuleDB).toHaveBeenCalledWith(1, "IN PROGRESS");
  });

  test('200 éxito al iniciar el juego', async () => {
    getGameRuleByIdDB.mockResolvedValue({ idGameManager: 10, idUser: 3, status: "WAITING" });
    getGameManagerByIdDB.mockResolvedValue({ idGameManager: 10 });
    patchStatusGameRuleDB.mockResolvedValue(true);

    const data = { idGameRule: 1, idUser: 3 };
    const result = await startGame(data);

    expect(result).toEqual({
      ok: true,
      message: "Game started successfully"
    });

    expect(getGameRuleByIdDB).toHaveBeenCalledWith(1);
    expect(getGameManagerByIdDB).toHaveBeenCalledWith(10);
    expect(patchStatusGameRuleDB).toHaveBeenCalledWith(1, "IN PROGRESS");
  });
});
