import { makeGetScoresByIdGameRuleLogic } from '../../../src/domain/logic/score-logic.js';
import { jest } from '@jest/globals';

describe('makeGetScoresByIdGameRuleLogic', () => {
  let getScoresByIdGameRule;
  let getUsersByIdsDB;
  let getScoresByIdGameRuleLogic;

  beforeEach(() => {
    getScoresByIdGameRule = jest.fn();
    getUsersByIdsDB = jest.fn();
    getScoresByIdGameRuleLogic = makeGetScoresByIdGameRuleLogic({ getScoresByIdGameRule, getUsersByIdsDB });
    jest.clearAllMocks();
  });

  test('Error si falta idGameRule', async () => {
    const result = await getScoresByIdGameRuleLogic(null);
    expect(result).toEqual({
      ok: false,
      status: 400,
      message: "Game Rule ID is required"
    });
    expect(getScoresByIdGameRule).not.toHaveBeenCalled();
    expect(getUsersByIdsDB).not.toHaveBeenCalled();
  });

  test('Devuelve scores formateados correctamente con listas más grandes', async () => {
    const fakeScores = [
      { dataValues: { idUser: 1, score: 50 } },
      { dataValues: { idUser: 2, score: 70 } },
      { dataValues: { idUser: 3, score: 30 } },
      { dataValues: { idUser: 4, score: 90 } },
    ];
    const fakeUsers = [
      { idUser: 1, userName: 'Alice' },
      { idUser: 2, userName: 'Bob' },
      { idUser: 3, userName: 'Charlie' },
      { idUser: 4, userName: 'Diana' },
      { idUser: 5, userName: 'Eve' }
    ];
  
    getScoresByIdGameRule.mockResolvedValue(fakeScores);
    getUsersByIdsDB.mockResolvedValue(fakeUsers);
  
    const result = await getScoresByIdGameRuleLogic(100);
  
    expect(result).toEqual({
      ok: true,
      data: {
        gameId: 100,
        scores: {
          Alice: 50,
          Bob: 70,
          Charlie: 30,
          Diana: 90
        }
      }
    });
  
    expect(getScoresByIdGameRule).toHaveBeenCalledWith(100);
    expect(getUsersByIdsDB).toHaveBeenCalledWith([1, 2, 3, 4]);
  });
  

  test('Omite scores si no encuentra username para idUser', async () => {
    const fakeScores = [
      { dataValues: { idUser: 1, score: 50 } },
      { dataValues: { idUser: 99, score: 100 } }  // Usuario no encontrado
    ];
    const fakeUsers = [
      { idUser: 1, userName: 'Alice' },
      { idUser: 2, userName: 'Bob' },
      { idUser: 3, userName: 'Charlie' },
      { idUser: 4, userName: 'Diana' },
      { idUser: 5, userName: 'Eve' }
    ];
  
    getScoresByIdGameRule.mockResolvedValue(fakeScores);
    getUsersByIdsDB.mockResolvedValue(fakeUsers);
  
    const result = await getScoresByIdGameRuleLogic(100);
  
    expect(result).toEqual({
      ok: true,
      data: {
        gameId: 100,
        scores: {
          Alice: 50
        }
      }
    });
  });
  
});
