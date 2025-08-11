import { makeGetCurrentPlayerLogic } from '../../../src/domain/logic/game-rule-logic.js';
import { jest } from '@jest/globals';

describe('makeGetCurrentPlayerLogic', () => {
  let getGameRuleByIdDB;
  let getCurrentPlayerLogic;

  beforeEach(() => {
    getGameRuleByIdDB = jest.fn();
    getCurrentPlayerLogic = makeGetCurrentPlayerLogic(getGameRuleByIdDB);
    jest.clearAllMocks();
  });

  test('Error si falta idGameRule', async () => {
    const result = await getCurrentPlayerLogic(null);
    expect(result).toEqual({
      ok: false,
      status: 400,
      message: "Missing required game rule data"
    });
  });

  test('Error si no existe el gameRule', async () => {
    getGameRuleByIdDB.mockResolvedValue(null);

    const result = await getCurrentPlayerLogic(123);
    expect(result).toEqual({
      ok: false,
      status: 404,
      message: "Game Rule not found"
    });
    expect(getGameRuleByIdDB).toHaveBeenCalledWith(123);
  });

  test('Devuelve el currentPlayer correctamente', async () => {
    const fakeGameRule = {
      idGameRule: 123,
      currentPlayer: 'Alice'
    };
    getGameRuleByIdDB.mockResolvedValue(fakeGameRule);

    const result = await getCurrentPlayerLogic(123);
    expect(result).toEqual({
      ok: true,
      value: { currentPlayer: "player: Alice" }
    });
    expect(getGameRuleByIdDB).toHaveBeenCalledWith(123);
  });
});
