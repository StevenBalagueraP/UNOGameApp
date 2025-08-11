import { makeUpdateGameManagerByIdLogic } from '../../../src/domain/logic/game-manager-logic.js';
import { jest } from '@jest/globals';

describe('updateGameManagerByIdLogic', () => {
  test('debe retornar 400 si faltan datos o ID', async () => {
    const updateGameManagerById = jest.fn();
    const updateLogic = makeUpdateGameManagerByIdLogic(updateGameManagerById);

    const result = await updateLogic(null, {});

    expect(result).toEqual({
      ok: false,
      status: 400,
      message: "Game Manager ID and data are required"
    });
  });

  test('debe retornar 404 si el game manager no existe', async () => {
    const updateGameManagerById = jest.fn().mockResolvedValue(null);
    const updateLogic = makeUpdateGameManagerByIdLogic(updateGameManagerById);

    const data = { title: 'UNO', status: 'active', maxPlayers: 4 };
    const result = await updateLogic('123', data);

    expect(result).toEqual({
      ok: false,
      status: 404,
      message: "Game Manager with id 123 not found"
    });
  });

  test('debe retornar el game manager actualizado', async () => {
    const updated = { id: '123', title: 'UNO', status: 'active', maxPlayers: 4 };
    const updateGameManagerById = jest.fn().mockResolvedValue(updated);
    const updateLogic = makeUpdateGameManagerByIdLogic(updateGameManagerById);

    const result = await updateLogic('123', updated);

    expect(result).toEqual({ ok: true, value: updated });
  });
});
