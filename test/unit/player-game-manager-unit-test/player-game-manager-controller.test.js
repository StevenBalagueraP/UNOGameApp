import { jest } from '@jest/globals';
import {
  makeJoinPlayerToTheGameController,
  makeStartGameController,
  makeLeaveGameController,
  makeFinishGameController,
  makeGetPlayersGameController
} from '../../../src/presentation/controllers/player-game-manager-controller.js';
import { Either } from '../../../src/domain/utils/monad-logic.js';

describe('Game Action Controllers', () => {
  let req, res, next;

  beforeEach(() => {
    req = { body: {}, params: {}, user: { idUser: 'user1' } };
    res = { status: jest.fn().mockReturnThis(), json: jest.fn() };
    next = jest.fn();
  });

  function testController(controllerFactory, logicMock, successValue) {
    const controller = controllerFactory({ [Object.keys(logicMock)[0]]: Object.values(logicMock)[0] });
    return async (reqData = {}) => {
      req.body = reqData.body || {};
      req.params = reqData.params || {};
      await controller(req, res, next);
      return { res, next };
    };
  }

  // --------- Join Player ---------
  test('joinPlayerToTheGameController calls next on Left', async () => {
    const joinPlayerToTheGameLogic = jest.fn().mockResolvedValue(Either.Left({ status: 400, message: 'Error' }));
    const call = await testController(makeJoinPlayerToTheGameController, { joinPlayerToTheGameLogic })({ body: { idGameRule: 'game1' } });
    expect(next).toHaveBeenCalledWith({ status: 400, message: 'Error', value: undefined });
  });

  test('joinPlayerToTheGameController responds 200 on Right', async () => {
    const joinPlayerToTheGameLogic = jest.fn().mockResolvedValue(Either.Right('Joined'));
    const call = await testController(makeJoinPlayerToTheGameController, { joinPlayerToTheGameLogic })({ body: { idGameRule: 'game1' } });
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({ message: 'Joined' });
  });

  // --------- Start Game ---------
  test('startGameController calls next on Left', async () => {
    const startGameLogic = jest.fn().mockResolvedValue(Either.Left({ status: 403, message: 'Not allowed' }));
    await makeStartGameController({ startGameLogic })(req, res, next);
    expect(next).toHaveBeenCalledWith({ status: 403, message: 'Not allowed', value: undefined });
  });

  test('startGameController responds 200 on Right', async () => {
    const startGameLogic = jest.fn().mockResolvedValue(Either.Right('Game Started'));
    await makeStartGameController({ startGameLogic })(req, res, next);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({ message: 'Game Started' });
  });

  // --------- Leave Game ---------
  test('leaveGameController calls next on Left', async () => {
    const leaveGameLogic = jest.fn().mockResolvedValue(Either.Left({ status: 400, message: 'Error' }));
    await makeLeaveGameController({ leaveGameLogic })(req, res, next);
    expect(next).toHaveBeenCalledWith({ status: 400, message: 'Error', value: undefined });
  });

  test('leaveGameController responds 200 on Right', async () => {
    const leaveGameLogic = jest.fn().mockResolvedValue(Either.Right('Left Game'));
    await makeLeaveGameController({ leaveGameLogic })(req, res, next);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({ message: 'Left Game' });
  });

  // --------- Finish Game ---------
  test('finishGameController calls next on Left', async () => {
    const finishGameLogic = jest.fn().mockResolvedValue(Either.Left({ status: 400, message: 'Error' }));
    await makeFinishGameController({ finishGameLogic })(req, res, next);
    expect(next).toHaveBeenCalledWith({ status: 400, message: 'Error', value: undefined });
  });

  test('finishGameController responds 200 on Right', async () => {
    const finishGameLogic = jest.fn().mockResolvedValue(Either.Right('Game Finished'));
    await makeFinishGameController({ finishGameLogic })(req, res, next);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({ message: 'Game Finished' });
  });

  // --------- Get Players Game ---------
  test('getPlayersGameController calls next on Left', async () => {
    const getPlayersGameLogic = jest.fn().mockResolvedValue(Either.Left({ status: 404, message: 'Game not found' }));
    req.params.id = 'game1';
    await makeGetPlayersGameController({ getPlayersGameLogic })(req, res, next);
    expect(next).toHaveBeenCalledWith({ status: 404, message: 'Game not found', value: undefined });
  });

  test('getPlayersGameController responds 200 on Right', async () => {
    const getPlayersGameLogic = jest.fn().mockResolvedValue(Either.Right([{ idUser: 'user1' }, { idUser: 'user2' }]));
    req.params.id = 'game1';
    await makeGetPlayersGameController({ getPlayersGameLogic })(req, res, next);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith([{ idUser: 'user1' }, { idUser: 'user2' }]);
  });
});
