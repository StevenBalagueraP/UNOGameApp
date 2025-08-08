import { makeGetTopDiscardedCardLogic } from '../../../src/domain/logic/discar-pile-logic.js';
import { jest } from '@jest/globals';

describe('makeGetTopDiscardedCardLogic', () => {
  let getTopDiscardedCardDB;
  let getTopDiscardedCardLogic;

  beforeEach(() => {
    getTopDiscardedCardDB = jest.fn();
    getTopDiscardedCardLogic = makeGetTopDiscardedCardLogic(getTopDiscardedCardDB);
    jest.clearAllMocks();
  });

  test('Error si no se proporciona idGameRule', async () => {
    const result = await getTopDiscardedCardLogic(null);
    expect(result).toEqual({
      ok: false,
      status: 400,
      message: "No data provided"
    });
  });

  test('Error si no hay cartas descartadas para el idGameRule', async () => {
    getTopDiscardedCardDB.mockResolvedValue(null);

    const result = await getTopDiscardedCardLogic(10);
    expect(result).toEqual({
      ok: false,
      status: 404,
      message: "No discarded cards found for this game rule"
    });
    expect(getTopDiscardedCardDB).toHaveBeenCalledWith(10);
  });

  test('Devuelve la carta descartada correctamente', async () => {
    const fakeCard = {
      idCard: 42,
      name: 'Ace of Spades',
      value: 1
    };
    getTopDiscardedCardDB.mockResolvedValue(fakeCard);

    const result = await getTopDiscardedCardLogic(10);
    expect(result).toEqual({
      ok: true,
      value: fakeCard
    });
    expect(getTopDiscardedCardDB).toHaveBeenCalledWith(10);
  });
});
