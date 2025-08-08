import { makeFinishGameLogic } from '../../../src/domain/logic/player-game-manager-logic.js';
import { jest } from '@jest/globals';

describe('makeFinishGameLogic', () => {
  let getGameRuleByIdDB;
  let patchStatusGameRuleDB;
  let finishGameLogic;

  beforeEach(() => {
    getGameRuleByIdDB = jest.fn();
    patchStatusGameRuleDB = jest.fn();
    finishGameLogic = makeFinishGameLogic(getGameRuleByIdDB, patchStatusGameRuleDB);
    jest.clearAllMocks();
  });

  test('Error si faltan datos', async () => {
    const result = await finishGameLogic({ idGameRule: null, idUser: null });
    expect(result).toEqual({
      ok: false,
      status: 400,
      message: "Invalid data provided"
    });
  });

  test('Error si regla de juego no encontrada', async () => {
    getGameRuleByIdDB.mockResolvedValue(null);
    const result = await finishGameLogic({ idGameRule: 1, idUser: 1 });
    expect(result).toEqual({
      ok: false,
      status: 404,
      message: "Game Rule with id 1 not found"
    });
    expect(getGameRuleByIdDB).toHaveBeenCalledWith(1);
  });

  test('Error si usuario no es creador o juego no está en progreso', async () => {
    const fakeGameRule = { idUser: 2, status: "WAITING" };
    getGameRuleByIdDB.mockResolvedValue(fakeGameRule);
    const result = await finishGameLogic({ idGameRule: 1, idUser: 1 });
    expect(result).toEqual({
      ok: false,
      status: 403,
      message: "Game cannot be finished "
    });
  });

  test('Error si falla actualizar estado', async () => {
    const fakeGameRule = { idUser: 1, status: "IN PROGRESS" };
    getGameRuleByIdDB.mockResolvedValue(fakeGameRule);
    patchStatusGameRuleDB.mockResolvedValue(null);
    const result = await finishGameLogic({ idGameRule: 1, idUser: 1 });
    expect(result).toEqual({
      ok: false,
      status: 500,
      message: "Failed to update game rule status"
    });
  });

  test('Éxito al finalizar juego', async () => {
    const fakeGameRule = { idUser: 1, status: "IN PROGRESS" };
    getGameRuleByIdDB.mockResolvedValue(fakeGameRule);
    patchStatusGameRuleDB.mockResolvedValue(true);
    const result = await finishGameLogic({ idGameRule: 1, idUser: 1 });
    expect(result).toEqual({
      ok: true,
      message: "Game finished successfully"
    });
  });
});
