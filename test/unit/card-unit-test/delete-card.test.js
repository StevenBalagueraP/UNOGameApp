import { makeDeleteCardLogic } from '../../../src/domain/logic/card-logic.js';
import { jest } from '@jest/globals';

describe('makeDeleteCardLogic', () => {
  const mockDeleteCardById = jest.fn();
  const mockGetCardByIdDB = jest.fn();
  const deleteCardLogic = makeDeleteCardLogic({
    deleteCardById: mockDeleteCardById,
    getCardByIdDB: mockGetCardByIdDB
  });

  test('debe retornar 400 si no se pasa ID', async () => {
    const result = await deleteCardLogic();
    expect(result).toEqual({
      ok: false,
      status: 400,
      error: "Card ID is required"
    });
  });

  test('debe retornar 404 si la carta no existe', async () => {
    mockGetCardByIdDB.mockResolvedValue(null);
    const result = await deleteCardLogic(5);
    expect(result).toEqual({
      ok: false,
      status: 404,
      error: "Card with id 5 not found"
    });
  });

  test('debe eliminar la carta exitosamente', async () => {
    mockGetCardByIdDB.mockResolvedValue({ id: 1 });
    const result = await deleteCardLogic(1);
    expect(result).toEqual({ ok: true });
  });
});
