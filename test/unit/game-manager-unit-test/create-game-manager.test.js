// create-game-manager.test.js
import { jest } from '@jest/globals';
import { makeCreateGameManagerLogic } from '../../../src/domain/logic/game-manager-logic.js';
import { GAME_MANAGER_REQUIRED_FIELDS } from '../../../src/domain/constants/required-fields.js';

// Mock del módulo validateData
const validateDataMock = jest.fn();
await jest.unstable_mockModule(
  '../../../src/domain/logic/validateData.js',
  () => ({ validateData: validateDataMock })
);

// Importa validateData después de mockear
const { validateData } = await import('../../../src/domain/logic/validateData.js');

describe('makeCreateGameManagerLogic', () => {
  const mockCreateGameManagerDB = jest.fn();
  const createGameManagerLogic = makeCreateGameManagerLogic(mockCreateGameManagerDB);

  const validData = { title: 'Epic Game', status: 'active', maxPlayers: 4 };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('returns CredentialError if data is invalid', async () => {
    validateDataMock.mockReturnValue(false);

    const result = await createGameManagerLogic({});
    expect(result.isLeft).toBe(true);
    expect(result.value.type).toBe('CredentialError');
  });

  test('returns ServerError if createGameManagerDB returns null', async () => {
    validateDataMock.mockReturnValue(true);
    mockCreateGameManagerDB.mockResolvedValue(null);

    const result = await createGameManagerLogic(validData);
    expect(result.isLeft).toBe(true);
    expect(result.value.type).toBe('ServerError');
  });

  test('creates game manager successfully if data is valid', async () => {
    validateDataMock.mockReturnValue(true);
    const fakeGameManager = { id: 'gm1', ...validData };
    mockCreateGameManagerDB.mockResolvedValue(fakeGameManager);

    const result = await createGameManagerLogic(validData);
    expect(result.isRight).toBe(true);
    expect(result.value).toEqual(fakeGameManager);
  });
});
