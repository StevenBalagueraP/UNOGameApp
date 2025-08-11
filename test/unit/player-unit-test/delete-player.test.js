import { makeDeletePlayerLogic } from '../../../src/domain/logic/player-logic.js';
import { jest } from '@jest/globals';

describe('deletePlayerLogic', () => {
  test('devuelve error si no se proporciona id', async () => {
    const getPlayerByIdDB = jest.fn();
    const deletePlayerById = jest.fn();
    const deletePlayerLogic = makeDeletePlayerLogic({ getPlayerByIdDB, deletePlayerById });

    const result = await deletePlayerLogic(null);

    expect(result).toEqual({
      ok: false,
      status: 400,
      message: "Player ID is required"
    });
  });

  test('devuelve error si el jugador no existe', async () => {
    const getPlayerByIdDB = jest.fn().mockResolvedValue(null);
    const deletePlayerById = jest.fn();
    const deletePlayerLogic = makeDeletePlayerLogic({ getPlayerByIdDB, deletePlayerById });

    const result = await deletePlayerLogic("999");

    expect(result).toEqual({
      ok: false,
      status: 404,
      message: "Player with id 999 not found"
    });
  });

  test('elimina el jugador si existe', async () => {
    const getPlayerByIdDB = jest.fn().mockResolvedValue({ id: "123", name: "Jugador" });
    const deletePlayerById = jest.fn().mockResolvedValue();
    const deletePlayerLogic = makeDeletePlayerLogic({ getPlayerByIdDB, deletePlayerById });

    const result = await deletePlayerLogic("123");

    expect(deletePlayerById).toHaveBeenCalledWith("123");
    expect(result).toEqual({ ok: true });
  });
});
