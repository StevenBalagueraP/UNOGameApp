import {
  makeCreateGameManagerController,
  makeGetGameManagerByIdController,
  makeUpdateGameManagerController,
  makeDeleteGameManagerController
} from '../../../src/presentation/controllers/game-manager-controller.js';
import { Either } from '../../../src/domain/utils/monad-logic.js';
import { jest } from '@jest/globals';

describe('GameManager Controllers', () => {
  let req, res, next;

  beforeEach(() => {
    req = { body: {}, params: {} };
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      send: jest.fn()
    };
    next = jest.fn();
  });

  describe('createGameManagerController', () => {
    it('should return 201 and the created game manager on success', async () => {
      const newGM = { id: 1, name: 'UNO' };
      const createGameManagerLogic = jest.fn().mockResolvedValue(Either.Right(newGM));
      const controller = makeCreateGameManagerController({ createGameManagerLogic });

      await controller(req, res, next);

      expect(createGameManagerLogic).toHaveBeenCalledWith(req.body);
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith(newGM);
    });

    it('should call next with error on failure', async () => {
      const error = { status: 400, message: 'Invalid data' };
      const createGameManagerLogic = jest.fn().mockResolvedValue(Either.Left(error));
      const controller = makeCreateGameManagerController({ createGameManagerLogic });

      await controller(req, res, next);

      expect(next).toHaveBeenCalledWith(error);
    });
  });

  describe('getGameManagerByIdController', () => {
    it('should return 200 and the game manager on success', async () => {
      const gm = { id: 1, name: 'UNO' };
      req.params.id = '1';
      const getGameManagerByIdLogic = jest.fn().mockResolvedValue(Either.Right(gm));
      const controller = makeGetGameManagerByIdController({ getGameManagerByIdLogic });

      await controller(req, res, next);

      expect(getGameManagerByIdLogic).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith(gm);
    });

    it('should call next with error on failure', async () => {
      const error = { status: 404, message: 'Not found' };
      req.params.id = '1';
      const getGameManagerByIdLogic = jest.fn().mockResolvedValue(Either.Left(error));
      const controller = makeGetGameManagerByIdController({ getGameManagerByIdLogic });

      await controller(req, res, next);

      expect(next).toHaveBeenCalledWith(error);
    });
  });

  describe('updateGameManagerController', () => {
    it('should return 200 and updated game manager on success', async () => {
      const updatedGM = { id: 1, name: 'Updated UNO' };
      req.params.id = '1';
      const updateGameManagerLogic = jest.fn().mockResolvedValue(Either.Right(updatedGM));
      const controller = makeUpdateGameManagerController({ updateGameManagerLogic });

      await controller(req, res, next);

      expect(updateGameManagerLogic).toHaveBeenCalledWith('1', req.body);
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith(updatedGM);
    });

    it('should call next with error on failure', async () => {
      const error = { status: 400, message: 'Cannot update' };
      req.params.id = '1';
      const updateGameManagerLogic = jest.fn().mockResolvedValue(Either.Left(error));
      const controller = makeUpdateGameManagerController({ updateGameManagerLogic });

      await controller(req, res, next);

      expect(next).toHaveBeenCalledWith(error);
    });
  });

  describe('deleteGameManagerController', () => {
    it('should return 204 on successful deletion', async () => {
      req.params.id = '1';
      const deleteGameManagerLogic = jest.fn().mockResolvedValue(Either.Right(null));
      const controller = makeDeleteGameManagerController({ deleteGameManagerLogic });

      await controller(req, res, next);

      expect(deleteGameManagerLogic).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(204);
      expect(res.send).toHaveBeenCalled();
    });

    it('should call next with error on failure', async () => {
      const error = { status: 404, message: 'Not found' };
      req.params.id = '1';
      const deleteGameManagerLogic = jest.fn().mockResolvedValue(Either.Left(error));
      const controller = makeDeleteGameManagerController({ deleteGameManagerLogic });

      await controller(req, res, next);

      expect(next).toHaveBeenCalledWith(error);
    });
  });
});
