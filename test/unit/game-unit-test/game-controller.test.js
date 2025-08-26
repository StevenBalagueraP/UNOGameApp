import { jest } from '@jest/globals';
import {
  makeCreateGameController,
  makeGetGameByIdController,
  makeUpdateGameByIdController,
  makeDeleteGameByIdController,
  makePatchGameByIdController
} from '../../../src/presentation/controllers/game-controller.js';
import { Either } from '../../../src/domain/utils/monad-logic.js';

describe('Game Controllers', () => {
  let req, res, next;

  beforeEach(() => {
    req = { body: {}, params: {} };
    res = { status: jest.fn().mockReturnThis(), json: jest.fn(), send: jest.fn() };
    next = jest.fn();
  });

  // --------- Create Game Controller ---------
  test('createGameController should call next on Left', async () => {
    const createGameLogic = jest.fn().mockResolvedValue(Either.Left({ status: 400, message: 'Error' }));
    const controller = makeCreateGameController({ createGameLogic });
    await controller(req, res, next);
    expect(next).toHaveBeenCalledWith({ status: 400, message: 'Error' });
  });

  test('createGameController should respond 201 on Right', async () => {
    const createGameLogic = jest.fn().mockResolvedValue(Either.Right({ id: '1', title: 'UNO' }));
    const controller = makeCreateGameController({ createGameLogic });
    await controller(req, res, next);
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith({ id: '1', title: 'UNO' });
  });

  // --------- Get Game By ID Controller ---------
  test('getGameByIdController should call next on Left', async () => {
    const getGameByIdLogic = jest.fn().mockResolvedValue(Either.Left({ status: 404, message: 'Not found' }));
    const controller = makeGetGameByIdController({ getGameByIdLogic });
    req.params.id = '1';
    await controller(req, res, next);
    expect(next).toHaveBeenCalledWith({ status: 404, message: 'Not found' });
  });

  test('getGameByIdController should respond 200 on Right', async () => {
    const getGameByIdLogic = jest.fn().mockResolvedValue(Either.Right({ id: '1', title: 'UNO' }));
    const controller = makeGetGameByIdController({ getGameByIdLogic });
    req.params.id = '1';
    await controller(req, res, next);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({ id: '1', title: 'UNO' });
  });

  // --------- Update Game By ID Controller ---------
  test('updateGameByIdController should call next on Left', async () => {
    const updateGameByIdLogic = jest.fn().mockResolvedValue(Either.Left({ status: 400, message: 'Error' }));
    const controller = makeUpdateGameByIdController({ updateGameByIdLogic });
    req.params.id = '1';
    await controller(req, res, next);
    expect(next).toHaveBeenCalledWith({ status: 400, message: 'Error' });
  });

  test('updateGameByIdController should respond 200 on Right', async () => {
    const updateGameByIdLogic = jest.fn().mockResolvedValue(Either.Right({ id: '1', title: 'UNO' }));
    const controller = makeUpdateGameByIdController({ updateGameByIdLogic });
    req.params.id = '1';
    await controller(req, res, next);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({ id: '1', title: 'UNO' });
  });

  // --------- Delete Game By ID Controller ---------
  test('deleteGameByIdController should call next on Left', async () => {
    const deleteGameByIdLogic = jest.fn().mockResolvedValue(Either.Left({ status: 404, message: 'Not found' }));
    const controller = makeDeleteGameByIdController({ deleteGameByIdLogic });
    req.params.id = '1';
    await controller(req, res, next);
    expect(next).toHaveBeenCalledWith({ status: 404, message: 'Not found' });
  });

  test('deleteGameByIdController should respond 204 on Right', async () => {
    const deleteGameByIdLogic = jest.fn().mockResolvedValue(Either.Right('Deleted'));
    const controller = makeDeleteGameByIdController({ deleteGameByIdLogic });
    req.params.id = '1';
    await controller(req, res, next);
    expect(res.status).toHaveBeenCalledWith(204);
    expect(res.send).toHaveBeenCalled();
  });

  // --------- Patch Game By ID Controller ---------
  test('patchGameByIdController should call next on Left', async () => {
    const patchGameByIdLogic = jest.fn().mockResolvedValue(Either.Left({ status: 400, message: 'Error' }));
    const controller = makePatchGameByIdController({ patchGameByIdLogic });
    req.params.id = '1';
    await controller(req, res, next);
    expect(next).toHaveBeenCalledWith({ status: 400, message: 'Error' });
  });

  test('patchGameByIdController should respond 200 on Right', async () => {
    const patchGameByIdLogic = jest.fn().mockResolvedValue(Either.Right({ id: '1', description: 'Updated' }));
    const controller = makePatchGameByIdController({ patchGameByIdLogic });
    req.params.id = '1';
    await controller(req, res, next);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({ id: '1', description: 'Updated' });
  });
});
