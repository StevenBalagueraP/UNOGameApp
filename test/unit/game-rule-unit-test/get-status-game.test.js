import { makeGetGameStatusLogic } from '../../../src/domain/logic/game-rule-logic.js';
import { jest } from '@jest/globals';

describe('makeGetGameStatusLogic', () => {
  let getGameRuleByIdDB;
  let getGameStatusLogic;

  beforeEach(() => {
    getGameRuleByIdDB = jest.fn();
    getGameStatusLogic = makeGetGameStatusLogic(getGameRuleByIdDB);
    jest.clearAllMocks();
  });

  test('Error si falta idGameRule', async () => {
    const result = await getGameStatusLogic(null);
    expect(result).toEqual({
      ok: false,
      status: 400,
      message: "Missing required game rule data"
    });
  });

  test('Error si no se encuentra gameRule', async () => {
    getGameRuleByIdDB.mockResolvedValue(null);

    const result = await getGameStatusLogic(1);
    expect(result).toEqual({
      ok: false,
      status: 404,
      message: "gameRule not found"
    });
    expect(getGameRuleByIdDB).toHaveBeenCalledWith(1);
  });

  test('Retorna estado del juego correctamente', async () => {
    const fakeGameRule = { idGameRule: 3, status: "WAITING" };
    getGameRuleByIdDB.mockResolvedValue(fakeGameRule);

    const result = await getGameStatusLogic(3);
    expect(result).toEqual({
      ok: true,
      value: {
        idGame: 3,
        status: "WAITING"
      }
    });
    expect(getGameRuleByIdDB).toHaveBeenCalledWith(3);
  });

  test('Retorna estado del juego correctamente', async () => {
    const fakeGameRule = { idGameRule: 1, status: "IN PROGRESS" };
    getGameRuleByIdDB.mockResolvedValue(fakeGameRule);

    const result = await getGameStatusLogic(1);
    expect(result).toEqual({
      ok: true,
      value: {
        idGame: 1,
        status: "IN PROGRESS"
      }
    });
    expect(getGameRuleByIdDB).toHaveBeenCalledWith(1);
  });

  test('Retorna estado del juego correctamente', async () => {
    const fakeGameRule = { idGameRule: 2, status: "COMPLETED" };
    getGameRuleByIdDB.mockResolvedValue(fakeGameRule);

    const result = await getGameStatusLogic(2);
    expect(result).toEqual({
      ok: true,
      value: {
        idGame: 2,
        status: "COMPLETED"
      }
    });
    expect(getGameRuleByIdDB).toHaveBeenCalledWith(2);
  });
});
