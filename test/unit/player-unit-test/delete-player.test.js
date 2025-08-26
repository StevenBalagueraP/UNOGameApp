import { makeDeletePlayerLogic } from '../../../src/domain/logic/player-logic.js';
import { jest } from '@jest/globals';

describe('deletePlayerLogic', () => {
  let deletePlayerById, getPlayerByIdDB, deleteLogic;

  beforeEach(() => {
    deletePlayerById = jest.fn();
    getPlayerByIdDB = jest.fn();
    deleteLogic = makeDeletePlayerLogic({ deletePlayerById, getPlayerByIdDB });
  });

  test('should return Left if no ID is provided', async () => {
    const result = await deleteLogic(null);
    expect(result.isLeft).toBe(true);
    expect(result.value.message).toBeDefined();
    expect(result.value.status).toBe(400);
  });

  test('should return Left if player does not exist', async () => {
    getPlayerByIdDB.mockResolvedValue(null);
    const result = await deleteLogic('player1');
    expect(getPlayerByIdDB).toHaveBeenCalledWith('player1');
    expect(result.isLeft).toBe(true);
    expect(result.value.message).toBe('Player not found');
    expect(result.value.status).toBe(404);
  });

  test('should return Right if player exists and is deleted', async () => {
    const mockPlayer = { id: 'player1', name: 'John' };
    getPlayerByIdDB.mockResolvedValue(mockPlayer);
    deletePlayerById.mockResolvedValue(true);

    const result = await deleteLogic('player1');
    expect(getPlayerByIdDB).toHaveBeenCalledWith('player1');
    expect(deletePlayerById).toHaveBeenCalledWith('player1');
    expect(result.isRight).toBe(true);
    expect(result.value).toBe('Player deleted successfully');
  });
});
