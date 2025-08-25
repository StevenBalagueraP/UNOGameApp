import { makeGetGameManagerByIdLogic } from '../../../src/domain/logic/game-manager-logic.js';
import { jest } from '@jest/globals';

describe('makeGetGameManagerByIdLogic', () => {

  test('should return Left with CredentialError if ID is not provided', async () => {
    const getGameManagerByIdDB = jest.fn();
    const getLogic = makeGetGameManagerByIdLogic(getGameManagerByIdDB);

    const result = await getLogic(null);

    expect(result.isLeft).toBe(true);
    expect(result.fold(
      (err) => err.message,
      () => null
    )).toBe('Missing required fields'); // ajusta según tu mensaje real en CredentialError
  });

  test('should return Left with NotFoundError if game manager does not exist', async () => {
    const getGameManagerByIdDB = jest.fn().mockResolvedValue(null);
    const getLogic = makeGetGameManagerByIdLogic(getGameManagerByIdDB);

    const result = await getLogic('123');

    expect(result.isLeft).toBe(true);
    const error = result.fold(
      (err) => err,
      () => null
    );
    expect(error.status).toBe(404);
    expect(error.message).toContain('Game Manager');
  });

  test('should return Right with game manager if it exists', async () => {
    const game = { id: '123', title: 'UNO' };
    const getGameManagerByIdDB = jest.fn().mockResolvedValue(game);
    const getLogic = makeGetGameManagerByIdLogic(getGameManagerByIdDB);

    const result = await getLogic('123');

    expect(result.isRight).toBe(true);
    expect(result.fold(
      () => null,
      (val) => val
    )).toEqual(game);
  });

});
