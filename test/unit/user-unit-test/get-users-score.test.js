// test/unit/score-logic.test.js
import { jest } from '@jest/globals';
import { CredentialError } from '../../../src/domain/error/credential-errors.js';
import { NotFoundError } from '../../../src/domain/error/general-errors.js';
import { makeGetScoresByIdGameRuleLogic } from '../../../src/domain/logic/score-logic.js';

describe('getScoresByIdGameRuleLogic', () => {
  let getScoresByIdGameRule;
  let getUsersByIdsDB;
  let getScoresLogic;

  beforeEach(() => {
    jest.clearAllMocks();
    getScoresByIdGameRule = jest.fn();
    getUsersByIdsDB = jest.fn();
    getScoresLogic = makeGetScoresByIdGameRuleLogic({ getScoresByIdGameRule, getUsersByIdsDB });
  });

  test('should return Left if idGameRule is missing', async () => {
    const result = await getScoresLogic(null);
    expect(result.isLeft).toBe(true);
    expect(result.value).toEqual(CredentialError({ idGameRule: null }));
  });

  test('should return Left if no scores found', async () => {
    getScoresByIdGameRule.mockResolvedValue(null);
    const result = await getScoresLogic(1);
    expect(result.isLeft).toBe(true);
    expect(result.value).toEqual(NotFoundError("Game Rule", 1));
  });

  test('should return Left if no users found', async () => {
    const scores = [
      { dataValues: { idUser: 1, score: 100 } },
      { dataValues: { idUser: 2, score: 200 } }
    ];
    getScoresByIdGameRule.mockResolvedValue(scores);
    getUsersByIdsDB.mockResolvedValue(null);

    const result = await getScoresLogic(1);
    expect(result.isLeft).toBe(true);
    expect(result.value).toEqual(NotFoundError("Users", [1, 2]));
  });

  test('should return Right with formatted scores', async () => {
    const scores = [
      { dataValues: { idUser: 1, score: 100 } },
      { dataValues: { idUser: 2, score: 200 } }
    ];
    const users = [
      { idUser: 1, userName: 'Alice' },
      { idUser: 2, userName: 'Bob' }
    ];

    getScoresByIdGameRule.mockResolvedValue(scores);
    getUsersByIdsDB.mockResolvedValue(users);

    const result = await getScoresLogic(1);
    expect(result.isLeft).toBe(false);
    expect(result.value).toEqual({
      gameId: 1,
      scores: {
        Alice: 100,
        Bob: 200
      }
    });
  });

  test('should skip scores for users not found in userMap', async () => {
    const scores = [
      { dataValues: { idUser: 1, score: 100 } },
      { dataValues: { idUser: 2, score: 200 } }
    ];
    const users = [
      { idUser: 1, userName: 'Alice' } // user 2 missing
    ];

    getScoresByIdGameRule.mockResolvedValue(scores);
    getUsersByIdsDB.mockResolvedValue(users);

    const result = await getScoresLogic(1);
    expect(result.isLeft).toBe(false);
    expect(result.value).toEqual({
      gameId: 1,
      scores: {
        Alice: 100
      }
    });
  });

  test('should handle empty scores array gracefully', async () => {
    getScoresByIdGameRule.mockResolvedValue([]);
    getUsersByIdsDB.mockResolvedValue([]);

    const result = await getScoresLogic(1);
    expect(result.isLeft).toBe(false);
    expect(result.value).toEqual({
      gameId: 1,
      scores: {}
    });
  });

  test('should handle scores with extra fields', async () => {
    const scores = [
      { dataValues: { idUser: 1, score: 100, extra: 'ignored' } }
    ];
    const users = [
      { idUser: 1, userName: 'Alice' }
    ];

    getScoresByIdGameRule.mockResolvedValue(scores);
    getUsersByIdsDB.mockResolvedValue(users);

    const result = await getScoresLogic(42);
    expect(result.isLeft).toBe(false);
    expect(result.value).toEqual({
      gameId: 42,
      scores: { Alice: 100 }
    });
  });
});
