import { jest } from '@jest/globals';

const passwordModule = await jest.unstable_mockModule(
  '../../../src/domain/utils/hash-password.js',
  () => ({
    makeHashPasswordLogic: jest.fn(async (password) => 'hashed-' + password),
    comparePassword: jest.fn(async (dataPassword, userPassword) =>
      dataPassword === 'correctPassword' && userPassword === 'hashed-correctPassword'
    ),
  })
);

const { makeLoginUserLogic } = await import('../../../src/domain/logic/user-logic.js');

describe('Login User Logic', () => {
  const loginUserLogic = makeLoginUserLogic({
    getUserByUserNameDB: jest.fn(async (username) => {
      if (username === 'existingUser') {
        return {
          username: 'existingUser',
          password: 'hashed-correctPassword',
        };
      }
      return null; 
    }),
  });

  test('should return Right(user) if credentials are correct', async () => {
    const result = await loginUserLogic({
      userName: 'existingUser',
      password: 'correctPassword',
    });

    expect(result.isRight).toBe(true);
    expect(result.isLeft).toBe(false);
    expect(result.value.access_token).toBeDefined();
  });

  test('should return Left(UserNotFoundError) if user does not exist', async () => {
    const result = await loginUserLogic({
      userName: 'nonExistingUser',
      password: 'anyPassword',
    });

    expect(result.isLeft).toBe(true);
    expect(result.isRight).toBe(false);
    expect(result.value.type).toBe('UserNotFoundError');
    expect(result.value.status).toBe(404);
    expect(result.value.value.userName).toBe('nonExistingUser');
  });

  test('should return Left(InvalidPasswordError) if password is wrong', async () => {
    const result = await loginUserLogic({
      userName: 'existingUser',
      password: 'wrongPassword',
    });

    expect(result.isLeft).toBe(true);
    expect(result.isRight).toBe(false);
    expect(result.value.type).toBe('InvalidPasswordError');
    expect(result.value.status).toBe(401);
    expect(result.value.value.userName).toBe('existingUser');
  });

  test('should return Left(CredentialError) if password is empty', async () => {
    const result = await loginUserLogic({
      userName: 'existingUser',
      password: '',
    });

    expect(result.isLeft).toBe(true);
    expect(result.isRight).toBe(false);
    expect(result.value.type).toBe('CredentialError');
    expect(result.value.status).toBe(400); 
    expect(result.value.value.userName).toBe('existingUser');
  });

  test('should return Left(CredentialError) if password is null', async () => {
    const result = await loginUserLogic({
      userName: 'existingUser',
      password: null,
    });

    expect(result.isLeft).toBe(true);
    expect(result.isRight).toBe(false);
    expect(result.value.type).toBe('CredentialError');
    expect(result.value.status).toBe(400); 
    expect(result.value.value.userName).toBe('existingUser');
  });
});
