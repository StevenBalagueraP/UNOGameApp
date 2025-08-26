import { makeGetTopDiscardedCardController } from '../../../src/presentation/controllers/discard-card-controller.js';
import { Either } from '../../../src/domain/utils/monad-logic.js'; 
import { jest } from '@jest/globals';

describe('getTopDiscardedCardController', () => {
  let req, res, next;

  beforeEach(() => {
    req = { params: {} };
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };
    next = jest.fn();
  });

  it('should return 200 and the top discarded card when logic succeeds', async () => {
    const topCard = { id: 10, name: 'Ace of Spades' };
    req.params.id = '5'; // id del juego
    const getTopDiscardedCardLogic = jest.fn().mockResolvedValue(Either.Right(topCard));
    const controller = makeGetTopDiscardedCardController({ getTopDiscardedCardLogic });

    await controller(req, res, next);

    expect(getTopDiscardedCardLogic).toHaveBeenCalledWith('5');
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(topCard);
  });

  it('should call next with error when logic fails', async () => {
    const error = { status: 404, message: 'No discarded cards' };
    req.params.id = '5';
    const getTopDiscardedCardLogic = jest.fn().mockResolvedValue(Either.Left(error));
    const controller = makeGetTopDiscardedCardController({ getTopDiscardedCardLogic });

    await controller(req, res, next);

    expect(next).toHaveBeenCalledWith({
      status: 404,
      message: 'No discarded cards'
    });
  });
});
