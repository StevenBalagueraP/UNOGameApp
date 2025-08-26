import { makeUpdateGameManagerByIdLogic } from '../../../src/domain/logic/game-manager-logic.js';
import { CredentialError } from '../../../src/domain/error/credential-errors.js';
import { ServerError } from '../../../src/domain/error/general-errors.js';
import { jest } from '@jest/globals';

describe('makeUpdateGameManagerByIdLogic', () => {
  let updateGameManagerById;

  beforeEach(() => {
    updateGameManagerById = jest.fn();
  });

  test('should return CredentialError if id is missing', async () => {
    const logic = makeUpdateGameManagerByIdLogic(updateGameManagerById);
    const data = { title: 'UNO', status: 'active', maxPlayers: 4 };
    const result = await logic(null, data);

    expect(result.isLeft).toBe(true);
    expect(result.value).toEqual(CredentialError({ id: null, ...data }));
  });

  test('should return CredentialError if data is invalid', async () => {
    const logic = makeUpdateGameManagerByIdLogic(updateGameManagerById);
    const invalidData = { title: 'UNO' }; // faltan campos obligatorios
    const result = await logic('123', invalidData);

    expect(result.isLeft).toBe(true);
    expect(result.value).toEqual(CredentialError({ id: '123', ...invalidData }));
  });

  test('should return ServerError if update fails', async () => {
    const logic = makeUpdateGameManagerByIdLogic(updateGameManagerById);
    const data = { title: 'UNO', status: 'active', maxPlayers: 4 };
    updateGameManagerById.mockResolvedValue(null); 

    const result = await logic('123', data);

    expect(updateGameManagerById).toHaveBeenCalledWith('123', data);
    expect(result.isLeft).toBe(true);
    expect(result.value).toEqual(ServerError("Game Manager", { id: '123', ...data }));
  });

  test('should return updated game manager if update succeeds', async () => {
    const logic = makeUpdateGameManagerByIdLogic(updateGameManagerById);
    const updatedGame = { id: '123', title: 'UNO', status: 'active', maxPlayers: 4 };
    const data = { title: 'UNO', status: 'active', maxPlayers: 4 };
    updateGameManagerById.mockResolvedValue(updatedGame);

    const result = await logic('123', data);

    expect(updateGameManagerById).toHaveBeenCalledWith('123', data);
    expect(result.isRight).toBe(true);
    expect(result.value).toEqual(updatedGame);
  });
});
