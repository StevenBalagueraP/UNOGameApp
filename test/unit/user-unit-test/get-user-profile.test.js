import { makeGetUserByIdLogic } from '../../../src/domain/logic/user-logic.js';
import { jest } from '@jest/globals';

describe('makeGetUserByIdLogic', () => {
  let getUserByIdDB;
  let getUserById;

  beforeEach(() => {
    getUserByIdDB = jest.fn();
    getUserById = makeGetUserByIdLogic({ getUserByIdDB });
  });

  test('Error si no se pasa id', async () => {
    const result = await getUserById(null);

    expect(result).toEqual({
      ok: false,
      status: 400,
      message: 'User ID is required'
    });
    expect(getUserByIdDB).not.toHaveBeenCalled();
  });

  test('Error si usuario no encontrado', async () => {
    getUserByIdDB.mockResolvedValue(null);

    const id = 'nonexistent-id';
    const result = await getUserById(id);

    expect(result).toEqual({
      ok: false,
      status: 404,
      message: `User with id ${id} not found`
    });
    expect(getUserByIdDB).toHaveBeenCalledWith(id);
  });

  test('Retorna usuario si existe', async () => {
    const fakeUser = { id: '123', name: 'Jerson', email: 'jerson@example.com' };
    getUserByIdDB.mockResolvedValue(fakeUser);

    const id = '123';
    const result = await getUserById(id);

    expect(result).toEqual({
      ok: true,
      value: fakeUser
    });
    expect(getUserByIdDB).toHaveBeenCalledWith(id);
  });
});
