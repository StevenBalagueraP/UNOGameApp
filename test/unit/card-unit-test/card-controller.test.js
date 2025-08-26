import { makeCreateCardController, makeGetCardByIdController, makeUpdateCardController, makeDeleteCardController } from '../../../src/presentation/controllers/card-controller.js';
import { Either } from '../../../src/domain/utils/monad-logic.js'; 
import { jest } from '@jest/globals';

describe('Card Controllers', () => {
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

  describe('createCardController', () => {
    it('should return 201 and card when createCardLogic succeeds', async () => {
      const card = { id: 1, name: 'Test Card' };
      const createCardLogic = jest.fn().mockResolvedValue(Either.Right(card));
      const controller = makeCreateCardController({ createCardLogic });

      await controller(req, res, next);

      expect(createCardLogic).toHaveBeenCalledWith(req.body);
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith(card);
    });

    it('should call next with error when createCardLogic fails', async () => {
      const error = { status: 400, message: 'Invalid data' };
      const createCardLogic = jest.fn().mockResolvedValue(Either.Left(error));
      const controller = makeCreateCardController({ createCardLogic });

      await controller(req, res, next);

      expect(next).toHaveBeenCalledWith({
        status: 400,
        message: 'Invalid data'
      });
    });
  });

  describe('getCardByIdController', () => {
    it('should return 200 and card when getCardByIdLogic succeeds', async () => {
      const card = { id: 1, name: 'Card 1' };
      req.params.id = '1';
      const getCardByIdLogic = jest.fn().mockResolvedValue(Either.Right(card));
      const controller = makeGetCardByIdController({ getCardByIdLogic });

      await controller(req, res, next);

      expect(getCardByIdLogic).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith(card);
    });

    it('should call next with error when getCardByIdLogic fails', async () => {
      const error = { status: 404, message: 'Card not found' };
      req.params.id = '1';
      const getCardByIdLogic = jest.fn().mockResolvedValue(Either.Left(error));
      const controller = makeGetCardByIdController({ getCardByIdLogic });

      await controller(req, res, next);

      expect(next).toHaveBeenCalledWith({
        status: 404,
        message: 'Card not found'
      });
    });
  });

  describe('updateCardController', () => {
    it('should return 200 and updated card when updateCardLogic succeeds', async () => {
      const updatedCard = { id: 1, name: 'Updated' };
      req.params.id = '1';
      const updateCardLogic = jest.fn().mockResolvedValue(Either.Right(updatedCard));
      const controller = makeUpdateCardController({ updateCardLogic });

      await controller(req, res, next);

      expect(updateCardLogic).toHaveBeenCalledWith('1', req.body);
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith(updatedCard);
    });

    it('should call next with error when updateCardLogic fails', async () => {
      const error = { status: 400, message: 'Cannot update' };
      req.params.id = '1';
      const updateCardLogic = jest.fn().mockResolvedValue(Either.Left(error));
      const controller = makeUpdateCardController({ updateCardLogic });

      await controller(req, res, next);

      expect(next).toHaveBeenCalledWith({
        status: 400,
        message: 'Cannot update'
      });
    });
  });

  describe('deleteCardController', () => {
    it('should return 204 when deleteCardLogic succeeds', async () => {
      req.params.id = '1';
      const deleteCardLogic = jest.fn().mockResolvedValue(Either.Right(null));
      const controller = makeDeleteCardController({ deleteCardLogic });

      await controller(req, res, next);

      expect(deleteCardLogic).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(204);
      expect(res.send).toHaveBeenCalled();
    });

    it('should call next with error when deleteCardLogic fails', async () => {
      const error = { status: 404, message: 'Card not found' };
      req.params.id = '1';
      const deleteCardLogic = jest.fn().mockResolvedValue(Either.Left(error));
      const controller = makeDeleteCardController({ deleteCardLogic });

      await controller(req, res, next);

      expect(next).toHaveBeenCalledWith({
        status: 404,
        message: 'Card not found'
      });
    });
  });
});
