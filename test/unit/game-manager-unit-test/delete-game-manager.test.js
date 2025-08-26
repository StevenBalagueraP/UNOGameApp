import { makeDeleteGameManagerByIdLogic } from '../../../src/domain/logic/game-manager-logic.js';
import { NotFoundError } from '../../../src/domain/error/general-errors.js';
import { CredentialError } from '../../../src/domain/error/credential-errors.js';
import { jest } from '@jest/globals';

describe('makeDeleteGameManagerByIdLogic', () => {

  test('should return CredentialError if no ID is provided', async () => {
    const deleteGameManagerById = jest.fn();
    const getGameManagerByIdDB = jest.fn();
    const logic = makeDeleteGameManagerByIdLogic(deleteGameManagerById, getGameManagerByIdDB);

    const result = await logic(null);

    expect(result.isLeft).toBe(true);
    expect(result.value).toEqual(CredentialError({ id: null }));
  });

  test('should return NotFoundError if game manager does not exist', async () => {
    const deleteGameManagerById = jest.fn();
    const getGameManagerByIdDB = jest.fn().mockResolvedValue(null);
    const logic = makeDeleteGameManagerByIdLogic(deleteGameManagerById, getGameManagerByIdDB);

    const result = await logic('123');

    expect(getGameManagerByIdDB).toHaveBeenCalledWith('123');
    expect(result.isLeft).toBe(true);
    expect(result.value).toEqual(NotFoundError('Game Manager', '123'));
  });

  test('should delete game manager and return success message if it exists', async () => {
    const deleteGameManagerById = jest.fn().mockResolvedValue(true);
    const getGameManagerByIdDB = jest.fn().mockResolvedValue({ id: '123', title: 'UNO' });
    const logic = makeDeleteGameManagerByIdLogic(deleteGameManagerById, getGameManagerByIdDB);

    const result = await logic('123');

    expect(getGameManagerByIdDB).toHaveBeenCalledWith('123');
    expect(deleteGameManagerById).toHaveBeenCalledWith('123');
    expect(result.isRight).toBe(true);
    expect(result.value).toBe("Game Manager deleted successfully");
  });

});
