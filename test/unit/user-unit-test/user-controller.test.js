// test/unit/user-controller.test.js
import { jest } from '@jest/globals';

describe('User Controllers', () => {
  let makeCreateUserController;
  let makeLoginUserController;
  let makeLogoutController;
  let makeGetUserProfileController;

  beforeAll(async () => {
    const module = await import('../../../src/presentation/controllers/user-controller.js');
    makeCreateUserController = module.makeCreateUserController;
    makeLoginUserController = module.makeLoginUserController;
    makeLogoutController = module.makeLogoutController;
    makeGetUserProfileController = module.makeGetUserProfileController;
  });

  // ----------------------- CREATE USER -----------------------
  describe('createUserController', () => {
    const createUserLogic = jest.fn();
    let createUserController;

    const next = jest.fn();
    const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };

    beforeEach(() => {
      jest.clearAllMocks();
      createUserController = makeCreateUserController({ createUserLogic });
    });

    test('should return 201 when user is created successfully', async () => {
      createUserLogic.mockResolvedValue({ isLeft: false, value: {} });
      await createUserController({ body: {} }, res, next);
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith({ message: "User Registered Successfully" });
    });

    test('should call next with error when createUserLogic returns Left', async () => {
      const error = { status: 400, message: 'Invalid', value: {} };
      createUserLogic.mockResolvedValue({ isLeft: true, value: error });
      await createUserController({ body: {} }, res, next);
      expect(next).toHaveBeenCalledWith(error);
    });

    test('should handle empty body gracefully', async () => {
      createUserLogic.mockResolvedValue({ isLeft: true, value: { status: 400, message: 'No data', value: {} } });
      await createUserController({ body: null }, res, next);
      expect(next).toHaveBeenCalledWith({ status: 400, message: 'No data', value: {} });
    });
  });

  // ----------------------- LOGIN USER -----------------------
  describe('loginUserController', () => {
    const loginUserLogic = jest.fn();
    let loginUserController;

    const next = jest.fn();
    const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };

    beforeEach(() => {
      jest.clearAllMocks();
      loginUserController = makeLoginUserController({ loginUserLogic });
    });

    test('should return 200 and token on successful login', async () => {
      loginUserLogic.mockResolvedValue({ isLeft: false, value: { access_token: 'token123' } });
      await loginUserController({ body: {} }, res, next);
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({ access_token: 'token123' });
    });

    test('should call next with error when login fails', async () => {
      const error = { status: 401, message: 'Invalid password', value: {} };
      loginUserLogic.mockResolvedValue({ isLeft: true, value: error });
      await loginUserController({ body: {} }, res, next);
      expect(next).toHaveBeenCalledWith(error);
    });

    test('should handle empty body gracefully', async () => {
      loginUserLogic.mockResolvedValue({ isLeft: true, value: { status: 400, message: 'No data', value: {} } });
      await loginUserController({ body: null }, res, next);
      expect(next).toHaveBeenCalledWith({ status: 400, message: 'No data', value: {} });
    });
  });

  // ----------------------- LOGOUT USER -----------------------
  describe('logoutController', () => {
    const logoutUserLogic = jest.fn();
    let logoutController;

    const next = jest.fn();
    const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };

    beforeEach(() => {
      jest.clearAllMocks();
      logoutController = makeLogoutController({ logoutUserLogic });
    });

    test('should return 200 and success message on logout', async () => {
      logoutUserLogic.mockResolvedValue({ isLeft: false });
      const req = { headers: { authorization: 'Bearer token123' } };
      await logoutController(req, res, next);
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({ message: "Logout successful" });
    });

    test('should call next with error when logout fails', async () => {
      const error = { status: 400, message: 'Invalid token', value: {} };
      logoutUserLogic.mockResolvedValue({ isLeft: true, value: error });
      const req = { headers: { authorization: 'Bearer token123' } };
      await logoutController(req, res, next);
      expect(next).toHaveBeenCalledWith(error);
    });

    test('should handle missing token gracefully', async () => {
      logoutUserLogic.mockResolvedValue({ isLeft: true, value: { status: 400, message: 'No token', value: {} } });
      const req = { headers: {} };
      await logoutController(req, res, next);
      expect(next).toHaveBeenCalledWith({ status: 400, message: 'No token', value: {} });
    });
  });

  // ----------------------- GET USER PROFILE -----------------------
  describe('getUserProfileController', () => {
    const getUserByIdLogic = jest.fn();
    let getUserProfileController;

    const next = jest.fn();
    const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };

    beforeEach(() => {
      jest.clearAllMocks();
      getUserProfileController = makeGetUserProfileController({ getUserByIdLogic });
    });

    test('should return 200 and user profile', async () => {
      getUserByIdLogic.mockResolvedValue({ isLeft: false, value: { idUser: 1, username: 'user' } });
      const req = { user: { idUser: 1 } };
      await getUserProfileController(req, res, next);
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({ idUser: 1, username: 'user' });
    });

    test('should call next with error when user not found', async () => {
      const error = { status: 404, message: 'User not found', value: {} };
      getUserByIdLogic.mockResolvedValue({ isLeft: true, value: error });
      const req = { user: { idUser: 2 } };
      await getUserProfileController(req, res, next);
      expect(next).toHaveBeenCalledWith(error);
    });

    test('should handle missing user ID gracefully', async () => {
      getUserByIdLogic.mockResolvedValue({ isLeft: true, value: { status: 400, message: 'No ID', value: {} } });
      const req = { user: {} };
      await getUserProfileController(req, res, next);
      expect(next).toHaveBeenCalledWith({ status: 400, message: 'No ID', value: {} });
    });
  });
});
