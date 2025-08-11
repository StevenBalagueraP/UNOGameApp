import { makeGetScoreByIdLogic } from '../../../src/domain/logic/score-logic.js';
import { jest } from '@jest/globals';

describe('makeGetScoreByIdLogic', () => {
  let getScoreByIdDB;

  beforeEach(() => {
    getScoreByIdDB = jest.fn();
  });

  test('debe retornar 400 si no se pasa ID', async () => {
    const getScoreByIdLogic = makeGetScoreByIdLogic({ getScoreByIdDB });
    const result = await getScoreByIdLogic(null);
    expect(result).toEqual({ ok: false, status: 400, message: "Score ID is required" });
  });

  test('debe retornar 404 si no encuentra el score', async () => {
    getScoreByIdDB.mockResolvedValue(null);
    const getScoreByIdLogic = makeGetScoreByIdLogic({ getScoreByIdDB });
    const result = await getScoreByIdLogic(1);
    expect(result).toEqual({ ok: false, status: 404, message: "Score with id 1 not found" });
  });

  test('debe retornar el score si existe', async () => {
    const score = { id: 1, value: 50 };
    getScoreByIdDB.mockResolvedValue(score);
    const getScoreByIdLogic = makeGetScoreByIdLogic({ getScoreByIdDB });
    const result = await getScoreByIdLogic(1);
    expect(result).toEqual({ ok: true, value: score });
  });
});
