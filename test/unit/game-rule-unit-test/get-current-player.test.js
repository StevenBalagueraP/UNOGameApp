import { makeGetCurrentPlayerLogic } from '../../../src/domain/logic/game-rule-logic.js';
import { jest } from '@jest/globals';

describe('getCurrentPlayerLogic', () => {
  let getCurrentPlayerLogic;
  let getGameRuleByIdDB, getPlayersByIdPlayerGameManager, getUserByIdDB;

  beforeEach(() => {
    getGameRuleByIdDB = jest.fn();
    getPlayersByIdPlayerGameManager = jest.fn();
    getUserByIdDB = jest.fn();

    getCurrentPlayerLogic = makeGetCurrentPlayerLogic({
      getGameRuleByIdDB,
      getPlayersByIdPlayerGameManager,
      getUserByIdDB
    });
  });

  test('should return Left when idGameRule is not provided', async () => {
    const result = await getCurrentPlayerLogic(null);
    expect(result.isLeft).toBe(true);
    expect(result.value.message).toBeDefined();
  });

  test('should return Left when gameRule does not exist', async () => {
    getGameRuleByIdDB.mockResolvedValue(null);

    const result = await getCurrentPlayerLogic('rule1');
    expect(result.isLeft).toBe(true);
    // Aquí puedes verificar NotFoundError si quieres
  });

  test('should return Right with current player', async () => {
    const mockGameRule = { currentPlayer: 1 };
    const mockPlayers = [{ idUser: 'user1' }];
    const mockUser = { userName: 'john_doe' };

    getGameRuleByIdDB.mockResolvedValue(mockGameRule);
    getPlayersByIdPlayerGameManager.mockResolvedValue(mockPlayers);
    getUserByIdDB.mockResolvedValue(mockUser);

    const result = await getCurrentPlayerLogic('rule1');
    expect(result.isRight).toBe(true);
    expect(result.value.current_player).toBe('john_doe');
  });
});
