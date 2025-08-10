// game-controller.test.js
import {
    makeCreateGameController,
    makeGetGameByIdController,
    makeUpdateGameByIdController,
    makeDeleteGameByIdController,
    makePatchGameByIdController
  } from '../../../src/presentation/controllers/game-controller.js';
import { jest } from '@jest/globals';
  
  describe('Game Controllers', () => {
    describe('createGameController', () => {
      const mockCreateGameLogic = jest.fn();
      const createGameController = makeCreateGameController({ createGameLogic: mockCreateGameLogic });
  
      it('should respond 201 with game on success', async () => {
        const gameData = { id: 1, name: 'Game' };
        mockCreateGameLogic.mockResolvedValueOnce({ ok: true, value: gameData });
  
        const req = { body: { name: 'Game' } };
        const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };
        const next = jest.fn();
  
        await createGameController(req, res, next);
  
        expect(res.status).toHaveBeenCalledWith(201);
        expect(res.json).toHaveBeenCalledWith(gameData);
        expect(next).not.toHaveBeenCalled();
      });
  
      it('should call next with error if createGameLogic fails', async () => {
        mockCreateGameLogic.mockResolvedValueOnce({ ok: false, status: 400, message: 'Bad Request' });
  
        const req = { body: {} };
        const res = { status: jest.fn(), json: jest.fn() };
        const next = jest.fn();
  
        await createGameController(req, res, next);
  
        expect(next).toHaveBeenCalledWith(expect.objectContaining({
          status: 400,
          message: 'Bad Request'
        }));
        expect(res.status).not.toHaveBeenCalled();
      });
    });
  
    describe('getGameByIdController', () => {
      const mockGetGameByIdLogic = jest.fn();
      const getGameByIdController = makeGetGameByIdController({ getGameByIdLogic: mockGetGameByIdLogic });
  
      it('should respond 200 with game on success', async () => {
        const game = { id: 1, name: 'Game' };
        mockGetGameByIdLogic.mockResolvedValueOnce({ ok: true, value: game });
  
        const req = { params: { id: '1' } };
        const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };
        const next = jest.fn();
  
        await getGameByIdController(req, res, next);
  
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith(game);
        expect(next).not.toHaveBeenCalled();
      });
  
      it('should call next with error if getGameByIdLogic fails', async () => {
        mockGetGameByIdLogic.mockResolvedValueOnce({ ok: false, status: 404, message: 'Not found' });
  
        const req = { params: { id: '99' } };
        const res = { status: jest.fn(), json: jest.fn() };
        const next = jest.fn();
  
        await getGameByIdController(req, res, next);
  
        expect(next).toHaveBeenCalledWith(expect.objectContaining({
          status: 404,
          message: 'Not found'
        }));
        expect(res.status).not.toHaveBeenCalled();
      });
    });
  
    describe('updateGameByIdController', () => {
      const mockUpdateGameByIdLogic = jest.fn();
      const updateGameByIdController = makeUpdateGameByIdController({ updateGameByIdLogic: mockUpdateGameByIdLogic });
  
      it('should respond 200 with updated game on success', async () => {
        const updatedGame = { id: 1, name: 'Updated Game' };
        mockUpdateGameByIdLogic.mockResolvedValueOnce({ ok: true, value: updatedGame });
  
        const req = { params: { id: '1' }, body: { name: 'Updated Game' } };
        const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };
        const next = jest.fn();
  
        await updateGameByIdController(req, res, next);
  
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith(updatedGame);
        expect(next).not.toHaveBeenCalled();
      });
  
      it('should call next with error if updateGameByIdLogic fails', async () => {
        mockUpdateGameByIdLogic.mockResolvedValueOnce({ ok: false, status: 400, message: 'Bad Request' });
  
        const req = { params: { id: '1' }, body: {} };
        const res = { status: jest.fn(), json: jest.fn() };
        const next = jest.fn();
  
        await updateGameByIdController(req, res, next);
  
        expect(next).toHaveBeenCalledWith(expect.objectContaining({
          status: 400,
          message: 'Bad Request'
        }));
        expect(res.status).not.toHaveBeenCalled();
      });
    });
  
    describe('deleteGameByIdController', () => {
      const mockDeleteGameByIdLogic = jest.fn();
      const deleteGameByIdController = makeDeleteGameByIdController({ deleteGameByIdLogic: mockDeleteGameByIdLogic });
  
      it('should respond 204 on successful delete', async () => {
        mockDeleteGameByIdLogic.mockResolvedValueOnce({ ok: true, value: {} });
  
        const req = { params: { id: '1' } };
        const res = { status: jest.fn().mockReturnThis(), send: jest.fn() };
        const next = jest.fn();
  
        await deleteGameByIdController(req, res, next);
  
        expect(res.status).toHaveBeenCalledWith(204);
        expect(res.send).toHaveBeenCalled();
        expect(next).not.toHaveBeenCalled();
      });
  
      it('should call next with error if deleteGameByIdLogic fails', async () => {
        mockDeleteGameByIdLogic.mockResolvedValueOnce({ ok: false, status: 404, message: 'Not found' });
  
        const req = { params: { id: '99' } };
        const res = { status: jest.fn(), send: jest.fn() };
        const next = jest.fn();
  
        await deleteGameByIdController(req, res, next);
  
        expect(next).toHaveBeenCalledWith(expect.objectContaining({
          status: 404,
          message: 'Not found'
        }));
        expect(res.status).not.toHaveBeenCalled();
      });
    });
  
    describe('patchGameByIdController', () => {
      const mockPatchGameByIdLogic = jest.fn();
      const patchGameByIdController = makePatchGameByIdController({ patchGameByIdLogic: mockPatchGameByIdLogic });
  
      it('should respond 200 with patched game on success', async () => {
        const patchedGame = { id: 1, description: 'New description' };
        mockPatchGameByIdLogic.mockResolvedValueOnce({ ok: true, value: patchedGame });
  
        const req = { params: { id: '1' }, body: { description: 'New description' } };
        const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };
        const next = jest.fn();
  
        await patchGameByIdController(req, res, next);
  
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith(patchedGame);
        expect(next).not.toHaveBeenCalled();
      });
  
      it('should call next with error if patchGameByIdLogic fails', async () => {
        mockPatchGameByIdLogic.mockResolvedValueOnce({ ok: false, status: 400, message: 'Bad Request' });
  
        const req = { params: { id: '1' }, body: { description: '' } };
        const res = { status: jest.fn(), json: jest.fn() };
        const next = jest.fn();
  
        await patchGameByIdController(req, res, next);
  
        expect(next).toHaveBeenCalledWith(expect.objectContaining({
          status: 400,
          message: 'Bad Request'
        }));
        expect(res.status).not.toHaveBeenCalled();
      });
    });
  });
  