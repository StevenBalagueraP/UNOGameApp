// test/unit/logout-logic.test.js
import { jest } from '@jest/globals';
import { TokenMissingError } from '../../../src/domain/error/token-errors.js';
import { makeLogOutUserLogic } from '../../../src/domain/logic/user-logic.js';

describe('logOutUserLogic', () => {
  let addTokenToBlacklist;
  let logOutUserLogic;

  beforeEach(() => {
    jest.clearAllMocks();
    addTokenToBlacklist = jest.fn();
    logOutUserLogic = makeLogOutUserLogic({ addTokenToBlacklist });
  });

  test('should return Left if token is missing', async () => {
    const result = await logOutUserLogic(null);
    expect(result.isLeft).toBe(true);
    expect(result.value).toEqual(TokenMissingError());
  });

  test('should call addTokenToBlacklist with the token', async () => {
    const token = 'token123';
    addTokenToBlacklist.mockResolvedValue(true);
    const result = await logOutUserLogic(token);
    expect(addTokenToBlacklist).toHaveBeenCalledWith(token);
    expect(result.isLeft).toBe(false);
    expect(result.value).toBe("Logout successful");
  });

  test('should return Right with success message', async () => {
    const token = 'abc';
    addTokenToBlacklist.mockResolvedValue(true);
    const result = await logOutUserLogic(token);
    expect(result.isLeft).toBe(false);
    expect(result.value).toBe("Logout successful");
  });

  test('should handle addTokenToBlacklist throwing an error', async () => {
    const token = 'tokenFail';
    addTokenToBlacklist.mockRejectedValue(new Error('DB error'));
    await expect(logOutUserLogic(token)).rejects.toThrow('DB error');
  });

  test('should not call addTokenToBlacklist if token is null', async () => {
    await logOutUserLogic(null);
    expect(addTokenToBlacklist).not.toHaveBeenCalled();
  });

  test('should work with empty string token', async () => {
    const token = '';
    const result = await logOutUserLogic(token);
    expect(addTokenToBlacklist).toHaveBeenCalledWith(token);
    expect(result.isLeft).toBe(false);
    expect(result.value).toBe("Logout successful");
  });
});
