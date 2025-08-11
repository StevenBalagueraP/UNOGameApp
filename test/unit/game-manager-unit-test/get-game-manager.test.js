import { makeGetGameManagerByIdLogic } from '../../../src/domain/logic/game-manager-logic.js';
import { jest } from '@jest/globals';

describe('getGameManagerByIdLogic', () => {
  test('debe retornar 400 si no se proporciona ID', async () => {
    const getGameManagerByIdDB = jest.fn();
    const getLogic = makeGetGameManagerByIdLogic(getGameManagerByIdDB);

    const result = await getLogic(null);

    expect(result).toEqual({
      ok: false,
      status: 400,
      message: "Game Manager ID is required"
    });
  });

  test('debe retornar 404 si no se encuentra el game manager', async () => {
    const getGameManagerByIdDB = jest.fn().mockResolvedValue(null);
    const getLogic = makeGetGameManagerByIdLogic(getGameManagerByIdDB);

    const result = await getLogic('123');

    expect(result).toEqual({
      ok: false,
      status: 404,
      message: "Game Manager with id 123 not found"
    });
  });

  test('debe retornar el game manager si existe', async () => {
    const game = { id: '123', title: 'UNO' };
    const getGameManagerByIdDB = jest.fn().mockResolvedValue(game);
    const getLogic = makeGetGameManagerByIdLogic(getGameManagerByIdDB);

    const result = await getLogic('123');

    expect(result).toEqual({ ok: true, value: game });
  });
});
