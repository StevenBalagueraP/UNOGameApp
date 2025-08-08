import { makeDeleteScoreByIdLogic } from '../../../src/domain/logic/score-logic.js';
import { jest } from '@jest/globals';

describe('makeDeleteScoreByIdLogic', () => {
  let deleteScoreById;
  let getScoreByIdDB;

  beforeEach(() => {
    deleteScoreById = jest.fn();
    getScoreByIdDB = jest.fn();
  });

  test('debe retornar 400 si no se pasa ID', async () => {
    const deleteLogic = makeDeleteScoreByIdLogic({ deleteScoreById, getScoreByIdDB });
    const result = await deleteLogic(null);
    expect(result).toEqual({ ok: false, status: 400, message: "Score ID is required" });
  });

  test('debe retornar 404 si el score no existe', async () => {
    getScoreByIdDB.mockResolvedValue(null);
    const deleteLogic = makeDeleteScoreByIdLogic({ deleteScoreById, getScoreByIdDB });
    const result = await deleteLogic(1);
    expect(result).toEqual({ ok: false, status: 404, message: "Score with id 1 not found" });
  });

  test('debe eliminar el score si existe', async () => {
    getScoreByIdDB.mockResolvedValue({ id: 1, value: 30 });
    const deleteLogic = makeDeleteScoreByIdLogic({ deleteScoreById, getScoreByIdDB });
    const result = await deleteLogic(1);
    expect(deleteScoreById).toHaveBeenCalledWith(1);
    expect(result).toEqual({ ok: true });
  });
});
