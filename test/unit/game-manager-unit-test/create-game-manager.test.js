import { makeCreateGameManagerLogic } from '../../../src/domain/logic/game-manager-logic.js';
import { jest } from '@jest/globals';

describe('createGameManagerLogic', () => {
  test('debe retornar 400 si faltan campos obligatorios', async () => {
    const createGameManagerDB = jest.fn();
    const createGameManagerLogic = makeCreateGameManagerLogic(createGameManagerDB);

    const result = await createGameManagerLogic({ title: 'UNO' }); // faltan campos

    expect(result).toEqual({
      ok: false,
      status: 400,
      message: "Missing required game manager data",
    });
  });

  test('debe crear un Game Manager correctamente', async () => {
    const mockGame = { id: '1', title: 'UNO', status: 'pending', maxPlayers: 4 };
    const createGameManagerDB = jest.fn().mockResolvedValue(mockGame);
    const createGameManagerLogic = makeCreateGameManagerLogic(createGameManagerDB);

    const result = await createGameManagerLogic(mockGame);

    expect(result).toEqual({ ok: true, value: mockGame });
    expect(createGameManagerDB).toHaveBeenCalledWith(mockGame);
  });

  test('debe pasar datos correctos al servicio de DB', async () => {
    const createGameManagerDB = jest.fn().mockResolvedValue({ success: true });
    const createGameManagerLogic = makeCreateGameManagerLogic(createGameManagerDB);

    const input = { title: 'UNO', status: 'active', maxPlayers: 4 };
    await createGameManagerLogic(input);

    expect(createGameManagerDB).toHaveBeenCalledWith(input);
  });
});
