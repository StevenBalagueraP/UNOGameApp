import { makeGetCardByIdLogic } from '../../../src/domain/logic/card-logic.js';
import { jest } from '@jest/globals';

describe('makeGetCardByIdLogic', () => {
  const mockGetCardByIdDB = jest.fn();
  const getCardByIdLogic = makeGetCardByIdLogic({ getCardByIdDB: mockGetCardByIdDB });

  test('debe retornar 400 si no se pasa ID', async () => {
    const result = await getCardByIdLogic();
    expect(result).toEqual({
      ok: false,
      status: 400,
      error: "Card ID is required"
    });
  });

  test('debe retornar 404 si la carta no existe', async () => {
    mockGetCardByIdDB.mockResolvedValue(null);
    const result = await getCardByIdLogic(5);
    expect(result).toEqual({
      ok: false,
      status: 404,
      error: "Card with id 5 not found"
    });
  });

  test('debe devolver la carta si existe', async () => {
    const card = { id: 1, color: 'red', value: '5', idGameManager: 1 };
    mockGetCardByIdDB.mockResolvedValue(card);
    const result = await getCardByIdLogic(1);
    expect(result).toEqual({ ok: true, value: card });
  });
});
