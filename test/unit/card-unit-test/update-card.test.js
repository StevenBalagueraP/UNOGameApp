import { makeUpdateCardLogic } from '../../../src/domain/logic/card-logic.js';
import { jest } from '@jest/globals';

describe('makeUpdateCardLogic', () => {
  const mockUpdateCardById = jest.fn();
  const updateCardLogic = makeUpdateCardLogic({ updateCardById: mockUpdateCardById });

  test('debe retornar 400 si falta ID o data', async () => {
    const result = await updateCardLogic(null, { color: 'blue' });
    expect(result).toEqual({
      ok: false,
      status: 400,
      error: "Card ID and data are required"
    });
  });

  test('debe retornar 404 si la carta no existe', async () => {
    mockUpdateCardById.mockResolvedValue(null);
    const result = await updateCardLogic(5, { color: 'blue' });
    expect(result).toEqual({
      ok: false,
      status: 404,
      error: "Card with id 5 not found"
    });
  });

  test('debe actualizar la carta exitosamente', async () => {
    const updatedCard = { id: 1, color: 'blue', value: '10', idGameManager: 1 };
    mockUpdateCardById.mockResolvedValue(updatedCard);
    const result = await updateCardLogic(1, updatedCard);
    expect(result).toEqual({ ok: true, value: updatedCard });
  });
});
