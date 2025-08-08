import { makeGetPlayerByIdLogic } from '../../../src/domain/logic/player-logic.js';
import { jest } from '@jest/globals';

describe('getPlayerByIdLogic', () => {
    let getPlayerByIdDB;
    let getPlayerByIdLogic;
  
    beforeEach(() => {
      getPlayerByIdDB = jest.fn();
      getPlayerByIdLogic = makeGetPlayerByIdLogic({ getPlayerByIdDB });
    });
  
    it('debe retornar error si no se proporciona ID', async () => {
      const response = await getPlayerByIdLogic();
      expect(response).toEqual({
        ok: false,
        status: 400,
        message: "Player ID is required",
      });
      expect(getPlayerByIdDB).not.toHaveBeenCalled();
    });
  
    it('debe retornar error si el jugador no existe', async () => {
      getPlayerByIdDB.mockResolvedValue(null);
  
      const response = await getPlayerByIdLogic("123");
      expect(getPlayerByIdDB).toHaveBeenCalledWith("123");
      expect(response).toEqual({
        ok: false,
        status: 404,
        message: "Player with id 123 not found",
      });
    });
  
    it('debe retornar jugador si existe', async () => {
      const mockPlayer = { id: "123", name: "Alice", age: 25 };
      getPlayerByIdDB.mockResolvedValue(mockPlayer);
  
      const response = await getPlayerByIdLogic("123");
  
      expect(getPlayerByIdDB).toHaveBeenCalledWith("123");
      expect(response).toEqual({
        ok: true,
        value: mockPlayer,
      });
    });
  });
  