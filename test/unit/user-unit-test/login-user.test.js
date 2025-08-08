import { jest } from '@jest/globals';

jest.unstable_mockModule('bcrypt', () => ({
  default: { compare: jest.fn() },
  compare: jest.fn()
}));

jest.unstable_mockModule(
  '../../../src/infrastructure/services/jwt-service.js',
  () => ({
    generateToken: jest.fn(() => 'fake.jwt.token')
  })
);

const { default: bcrypt } = await import('bcrypt'); 
const { makeLoginUserLogic } = await import('../../../src/domain/logic/user-logic.js');

describe('makeLoginUserLogic', () => {
  let getUserByUserNameDB;
  let loginUserLogic;

  beforeEach(() => {
    getUserByUserNameDB = jest.fn();
    loginUserLogic = makeLoginUserLogic({ getUserByUserNameDB });
    jest.clearAllMocks();
  });

  test('Falla si faltan campos requeridos', async () => {
    const res = await loginUserLogic({ userName: '', password: '' });
    expect(res).toEqual({
      ok: false,
      status: 400,
      message: "Missing required fields: username or password"
    });
  });

  test('Falla si el usuario no existe', async () => {
    getUserByUserNameDB.mockResolvedValue(null);
    const res = await loginUserLogic({ userName: 'john', password: '1234' });
    expect(res).toEqual({
      ok: false,
      status: 404,
      message: "User not found"
    });
  });

  test('Falla si la contraseña es inválida', async () => {
    getUserByUserNameDB.mockResolvedValue({ userName: 'john', password: 'hashedpass' });
    bcrypt.compare.mockResolvedValue(false);

    const res = await loginUserLogic({ userName: 'john', password: 'wrongpass' });
    expect(res).toEqual({
      ok: false,
      status: 401,
      message: "Invalid password"
    });
  });

  test('Login exitoso devuelve token', async () => {
    getUserByUserNameDB.mockResolvedValue({
      idUser: 1,
      userName: 'john',
      email: 'john@example.com',
      password: 'hashedpass'
    });
    bcrypt.compare.mockResolvedValue(true);

    const res = await loginUserLogic({ userName: 'john', password: '1234' });

    expect(res.ok).toBe(true);
    expect(res.access_token).toBe('fake.jwt.token');
  });
});
