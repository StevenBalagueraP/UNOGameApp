// logout-user.test.js
import { makeLogOutUserLogic } from '../../../src/domain/logic/user-logic.js'; 
import { jest } from '@jest/globals';

describe('makeLogOutUserLogic', () => {
  let mockAddTokenToBlacklist;
  let logOutUser;

  beforeEach(() => {
    mockAddTokenToBlacklist = jest.fn(); // simulamos la función
    logOutUser = makeLogOutUserLogic({ addTokenToBlacklist: mockAddTokenToBlacklist });
  });

  test('debe devolver error si no se pasa token', async () => {
    const result = await logOutUser(null);

    expect(result.ok).toBe(false);
    expect(result.status).toBe(400);
    expect(result.message).toBe('Token is required for logout');
    expect(mockAddTokenToBlacklist).not.toHaveBeenCalled();
  });

  test('debe cerrar sesión correctamente si se pasa token', async () => {
    const token = 'fake-jwt-token';
    const result = await logOutUser(token);

    expect(result.ok).toBe(true);
    expect(result.message).toBe('Logout successful');
    expect(mockAddTokenToBlacklist).toHaveBeenCalledTimes(1);
    expect(mockAddTokenToBlacklist).toHaveBeenCalledWith(token);
  });
});
