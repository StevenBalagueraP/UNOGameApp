// game-logic.test.js
import {
    makeCreateGameLogic,
    makeGetGameByIdLogic,
    makeUpdateGameByIdLogic,
    makeDeeleteGameByIdLogic,
    makePatchGameByIdLogic
  } from '../../../src/domain/logic/game-logic.js';
import { jest } from '@jest/globals';
  
  describe('Game logic tests', () => {
    describe('createGameLogic', () => {
      const mockCreateGameDB = jest.fn();
      const createGameLogic = makeCreateGameLogic(mockCreateGameDB);
  
      it('should return error if data is missing', async () => {
        const res = await createGameLogic({ name: 'Game' }); 
        expect(res.ok).toBe(false);
        expect(res.status).toBe(400);
        expect(res.message).toMatch(/missing required/i);
      });
  
      it('should create game successfully', async () => {
        const gameData = { name: 'Game', gender: 'Action', platform: 'PC' };
        mockCreateGameDB.mockResolvedValueOnce({ id: 1, ...gameData });
        const res = await createGameLogic(gameData);
        expect(res.ok).toBe(true);
        expect(res.value).toEqual({ id: 1, ...gameData });
      });
    });
  
    describe('getGameByIdLogic', () => {
      const mockGetGameByIdDB = jest.fn();
      const getGameByIdLogic = makeGetGameByIdLogic(mockGetGameByIdDB);
  
      it('should return error if id is missing', async () => {
        const res = await getGameByIdLogic(null);
        expect(res.ok).toBe(false);
        expect(res.status).toBe(400);
        expect(res.message).toMatch(/id is required/i);
      });
  
      it('should return game if found', async () => {
        const game = { id: 1, name: 'Test Game' };
        mockGetGameByIdDB.mockResolvedValueOnce(game);
        const res = await getGameByIdLogic(1);
        expect(res.ok).toBe(true);
        expect(res.value).toEqual(game);
      });
  
      it('should return 404 if game not found', async () => {
        mockGetGameByIdDB.mockResolvedValueOnce(null);
        const res = await getGameByIdLogic(99);
        expect(res.ok).toBe(false);
        expect(res.status).toBe(404);
      });
    });
  
    describe('updateGameByIdLogic', () => {
      const mockUpdateGameById = jest.fn();
      const updateGameByIdLogic = makeUpdateGameByIdLogic(mockUpdateGameById);
  
      it('should return error if id or data missing', async () => {
        const res = await updateGameByIdLogic(null, { name: 'New Name' });
        expect(res.ok).toBe(false);
        expect(res.status).toBe(400);
      });
  
      it('should update game successfully', async () => {
        const updatedGame = { id: 1, name: 'New Name' };
        mockUpdateGameById.mockResolvedValueOnce(updatedGame);
        const res = await updateGameByIdLogic(1, { name: 'New Name' });
        expect(res.ok).toBe(true);
        expect(res.value).toEqual(updatedGame);
      });
  
      it('should return 404 if game not found', async () => {
        mockUpdateGameById.mockResolvedValueOnce(null);
        const res = await updateGameByIdLogic(99, { name: 'New Name' });
        expect(res.ok).toBe(false);
        expect(res.status).toBe(404);
      });
    });
  
    describe('deleteGameByIdLogic', () => {
      const mockDeleteGameById = jest.fn();
      const mockGetGameByIdDB = jest.fn();
      const deleteGameByIdLogic = makeDeeleteGameByIdLogic(mockDeleteGameById, mockGetGameByIdDB);
  
      it('should return error if id missing', async () => {
        const res = await deleteGameByIdLogic(null);
        expect(res.ok).toBe(false);
        expect(res.status).toBe(400);
      });
  
      it('should return 404 if game not found', async () => {
        mockGetGameByIdDB.mockResolvedValueOnce(null);
        const res = await deleteGameByIdLogic(99);
        expect(res.ok).toBe(false);
        expect(res.status).toBe(404);
      });
  
      it('should delete game successfully', async () => {
        const deletedGame = { id: 1, name: 'Deleted Game' };
        mockGetGameByIdDB.mockResolvedValueOnce(deletedGame);
        mockDeleteGameById.mockResolvedValueOnce(deletedGame);
        const res = await deleteGameByIdLogic(1);
        expect(res.ok).toBe(true);
        expect(res.value).toEqual(deletedGame);
      });
    });
  
    describe('patchGameByIdLogic', () => {
      const mockPatchGameById = jest.fn();
      const mockGetGameByIdDB = jest.fn();
      const patchGameByIdLogic = makePatchGameByIdLogic(mockPatchGameById, mockGetGameByIdDB);
  
      it('should return error if id or description missing', async () => {
        const res = await patchGameByIdLogic(null, 'desc');
        expect(res.ok).toBe(false);
        expect(res.status).toBe(400);
      });
  
      it('should return 404 if game not found', async () => {
        mockGetGameByIdDB.mockResolvedValueOnce(null);
        const res = await patchGameByIdLogic(99, 'desc');
        expect(res.ok).toBe(false);
        expect(res.status).toBe(404);
      });
  
      it('should patch game successfully', async () => {
        const updatedGame = { id: 1, description: 'desc' };
        mockGetGameByIdDB.mockResolvedValueOnce({ id: 1 });
        mockPatchGameById.mockResolvedValueOnce(updatedGame);
        const res = await patchGameByIdLogic(1, 'desc');
        expect(res.ok).toBe(true);
        expect(res.value).toEqual(updatedGame);
      });
    });
  });
  