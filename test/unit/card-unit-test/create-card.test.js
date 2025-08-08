import { makeCreateCardLogic } from '../../../src/domain/logic/card-logic.js';
import { jest } from '@jest/globals';

describe('makeCreateCardLogic', () => {
  const mockCreateCardDB = jest.fn();
  const createCardLogic = makeCreateCardLogic({ createCardDB: mockCreateCardDB });

  test('debe retornar 400 si faltan datos requeridos', async () => {
    const result = await createCardLogic({ color: 'red', value: '5' });
    expect(result).toEqual({
      ok: false,
      status: 400,
      error: "Missing required card data"
    });
  });

  test('debe retornar 500 si createCardDB devuelve null', async () => {
    mockCreateCardDB.mockResolvedValue(null);
    const result = await createCardLogic({ color: 'red', value: '5', idGameManager: 1 });
    expect(result).toEqual({
      ok: false,
      status: 500,
      error: "Failed to create card"
    });
  });

  test('debe crear la carta exitosamente', async () => {
    const card = { id: 1, color: 'red', value: '5', idGameManager: 1 };
    mockCreateCardDB.mockResolvedValue(card);
    const result = await createCardLogic(card);
    expect(result).toEqual({ ok: true, value: card });
  });
});
