import { makeUpdateScoreByIdLogic } from '../../../src/domain/logic/score-logic.js';
import { jest } from '@jest/globals';

describe('makeUpdateScoreByIdLogic', () => {
  let updateScoreById;

  beforeEach(() => {
    updateScoreById = jest.fn();
  });

  test('debe retornar 400 si faltan datos requeridos', async () => {
    const updateLogic = makeUpdateScoreByIdLogic({ updateScoreById });
    const result = await updateLogic(null, { idUser: 1, idGameRule: 2 });
    expect(result).toEqual({
      ok: false,
      status: 400,
      message: "Score ID and player/game manager IDs are required"
    });
  });

  test('debe retornar 404 si no encuentra el score', async () => {
    updateScoreById.mockResolvedValue(null);
    const updateLogic = makeUpdateScoreByIdLogic({ updateScoreById });
    const result = await updateLogic(1, { idUser: 1, idGameRule: 2 });
    expect(result).toEqual({ ok: false, status: 404, message: "Score with id 1 not found" });
  });

  test('debe retornar el score actualizado si existe', async () => {
    const updatedScore = { id: 1, value: 60 };
    updateScoreById.mockResolvedValue(updatedScore);
    const updateLogic = makeUpdateScoreByIdLogic({ updateScoreById });
    const result = await updateLogic(1, { idUser: 1, idGameRule: 2 });
    expect(result).toEqual({ ok: true, value: updatedScore });
  });
});
