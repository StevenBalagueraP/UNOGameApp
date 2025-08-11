import { makeDeleteGameManagerByIdLogic } from '../../../src/domain/logic/game-manager-logic.js';
import { jest } from '@jest/globals';

describe('deleteGameManagerByIdLogic', () => {
  test('debe retornar 400 si no se proporciona ID', async () => {
    const deleteLogic = makeDeleteGameManagerByIdLogic(jest.fn(), jest.fn());

    const result = await deleteLogic(null);

    expect(result).toEqual({
      ok: false,
      status: 400,
      message: "Game Manager ID is required"
    });
  });

  test('debe retornar 404 si no se encuentra el game manager', async () => {
    const getGameManagerByIdDB = jest.fn().mockResolvedValue(null);
    const deleteLogic = makeDeleteGameManagerByIdLogic(jest.fn(), getGameManagerByIdDB);

    const result = await deleteLogic('999');

    expect(result).toEqual({
      ok: false,
      status: 404,
      message: "Game Manager with id 999 not found"
    });
  });

  test('debe eliminar el game manager si existe', async () => {
    const getGameManagerByIdDB = jest.fn().mockResolvedValue({ id: '123' });
    const deleteGameManagerById = jest.fn().mockResolvedValue();
    const deleteLogic = makeDeleteGameManagerByIdLogic(deleteGameManagerById, getGameManagerByIdDB);

    const result = await deleteLogic('123');

    expect(result).toEqual({ ok: true });
    expect(deleteGameManagerById).toHaveBeenCalledWith('123');
  });
});
