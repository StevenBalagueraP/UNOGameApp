import { makeUpdatePlayerLogic } from '../../../src/domain/logic/player-logic.js';
import { jest } from '@jest/globals';

describe('updatePlayerLogic', () => {
  test('devuelve error si no se proporciona id ni campos a actualizar', async () => {
    const updatePlayerById = jest.fn();
    const updatePlayerLogic = makeUpdatePlayerLogic({ updatePlayerById });

    const result = await updatePlayerLogic(null, {});
    
    expect(result).toEqual({
      ok: false,
      status: 400,
      message: "Player ID and at least one field to update are required"
    });
  });

  test('devuelve error si el jugador no existe', async () => {
    const updatePlayerById = jest.fn().mockResolvedValue(null);
    const updatePlayerLogic = makeUpdatePlayerLogic({ updatePlayerById });

    const result = await updatePlayerLogic("123", { name: "Nuevo Nombre" });

    expect(result).toEqual({
      ok: false,
      status: 404,
      message: "Player with id 123 not found"
    });
  });

  test('devuelve jugador actualizado si todo está bien', async () => {
    const fakePlayer = { id: "123", name: "Nuevo Nombre" };
    const updatePlayerById = jest.fn().mockResolvedValue(fakePlayer);
    const updatePlayerLogic = makeUpdatePlayerLogic({ updatePlayerById });

    const result = await updatePlayerLogic("123", { name: "Nuevo Nombre" });

    expect(result).toEqual({
      ok: true,
      value: fakePlayer
    });
  });
});
