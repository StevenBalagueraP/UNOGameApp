import { makeCreateGameRuleController, makeGetGameStatusController, makeGetCurrentPlayerController } from '../../../src/presentation/controllers/game-rule-controller.js';
import { jest } from '@jest/globals';

describe('Game Rule Controllers', () => {

  describe('createGameRuleController', () => {
    let createGameRuleLogic;
    let req, res, next;

    beforeEach(() => {
      createGameRuleLogic = jest.fn();
      req = { body: { title: 'UNO' }, user: { idUser: 'user123' } };
      res = { status: jest.fn().mockReturnThis(), json: jest.fn() };
      next = jest.fn();
    });

    test('should call next with error if result is Left', async () => {
      createGameRuleLogic.mockResolvedValue({
        isLeft: true,
        value: { status: 400, message: 'Error', value: {} }
      });

      const controller = makeCreateGameRuleController({ createGameRuleLogic });
      await controller(req, res, next);

      expect(next).toHaveBeenCalledWith({
        status: 400,
        message: 'Error',
        value: {}
      });
      expect(res.status).not.toHaveBeenCalled();
    });

    test('should return 201 with value if result is Right', async () => {
      createGameRuleLogic.mockResolvedValue({
        isLeft: false,
        value: { id: 'rule1', title: 'UNO', idUser: 'user123' }
      });

      const controller = makeCreateGameRuleController({ createGameRuleLogic });
      await controller(req, res, next);

      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith({ id: 'rule1', title: 'UNO', idUser: 'user123' });
      expect(next).not.toHaveBeenCalled();
    });
  });

  describe('getGameStatusController', () => {
    let getGameStatusLogic, req, res, next;

    beforeEach(() => {
      getGameStatusLogic = jest.fn();
      req = { params: { id: 'rule1' } };
      res = { status: jest.fn().mockReturnThis(), json: jest.fn() };
      next = jest.fn();
    });

    test('should call next with error if result is Left', async () => {
      getGameStatusLogic.mockResolvedValue({
        isLeft: true,
        value: { status: 404, message: 'Not Found', value: 'rule1' }
      });

      const controller = makeGetGameStatusController({ getGameStatusLogic });
      await controller(req, res, next);

      expect(next).toHaveBeenCalledWith({
        status: 404,
        message: 'Not Found',
        value: 'rule1'
      });
      expect(res.status).not.toHaveBeenCalled();
    });

    test('should return 200 with value if result is Right', async () => {
      const gameStatus = { id: 'rule1', status: 'active' };
      getGameStatusLogic.mockResolvedValue({
        isLeft: false,
        value: gameStatus
      });

      const controller = makeGetGameStatusController({ getGameStatusLogic });
      await controller(req, res, next);

      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith(gameStatus);
      expect(next).not.toHaveBeenCalled();
    });
  });

  describe('getCurrentPlayerController', () => {
    let getCurrentPlayerLogic, req, res, next;

    beforeEach(() => {
      getCurrentPlayerLogic = jest.fn();
      req = { params: { id: 'rule1' } };
      res = { status: jest.fn().mockReturnThis(), json: jest.fn() };
      next = jest.fn();
    });

    test('should call next with error if result is Left', async () => {
      getCurrentPlayerLogic.mockResolvedValue({
        isLeft: true,
        value: { status: 404, message: 'Not Found', value: 'rule1' }
      });

      const controller = makeGetCurrentPlayerController({ getCurrentPlayerLogic });
      await controller(req, res, next);

      expect(next).toHaveBeenCalledWith({
        status: 404,
        message: 'Not Found',
        value: 'rule1'
      });
      expect(res.status).not.toHaveBeenCalled();
    });

    test('should return 200 with value if result is Right', async () => {
      const currentPlayer = { id: 'player1', name: 'Alice' };
      getCurrentPlayerLogic.mockResolvedValue({
        isLeft: false,
        value: currentPlayer
      });

      const controller = makeGetCurrentPlayerController({ getCurrentPlayerLogic });
      await controller(req, res, next);

      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith(currentPlayer);
      expect(next).not.toHaveBeenCalled();
    });
  });

});
