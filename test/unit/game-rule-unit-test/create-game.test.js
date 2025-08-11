import { makeCreateGameRuleLogic } from '../../../src/domain/logic/game-rule-logic.js';
import { jest } from '@jest/globals';

describe('makeCreateGameRuleLogic', () => {
  let createGameRuleDB;
  let createGameRule;

  beforeEach(() => {
    createGameRuleDB = jest.fn();
    createGameRule = makeCreateGameRuleLogic(createGameRuleDB);
  });

  test('Error si faltan datos requeridos', async () => {
    const data = { idGameManager: null, rules: null, idUser: null };

    const result = await createGameRule(data);

    expect(result).toEqual({
      ok: false,
      status: 400,
      message: "Missing required game rule data"
    });
    expect(createGameRuleDB).not.toHaveBeenCalled();
  });

  test('Error si createGameRuleDB falla', async () => {
    createGameRuleDB.mockResolvedValue(null);

    const data = { idGameManager: 1, rules: 'rule1', idUser: 2 };
    const result = await createGameRule(data);

    expect(result).toEqual({
      ok: false,
      status: 500,
      message: "Failed to create game rule"
    });
    expect(createGameRuleDB).toHaveBeenCalledWith(data);
  });

  test('Éxito si se crea la regla de juego', async () => {
    const fakeGameRule = { idGameRule: 123 };
    createGameRuleDB.mockResolvedValue(fakeGameRule);

    const data = { idGameManager: 1, rules: 'rule1', idUser: 2 };
    const result = await createGameRule(data);

    expect(result).toEqual({
      ok: true,
      message: "Game Created Succesfully",
      value: fakeGameRule.idGameRule
    });
    expect(createGameRuleDB).toHaveBeenCalledWith(data);
  });
});
