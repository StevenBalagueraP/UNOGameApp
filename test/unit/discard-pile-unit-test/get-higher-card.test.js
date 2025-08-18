import { makeGetTopDiscardedCardLogic } from '../../../src/domain/logic/discar-pile-logic.js';
import { jest } from '@jest/globals';
import { Either } from '../../../src/domain/logic/monad-logic.js';
import { CredentialError } from '../../../src/domain/error/credential-errors.js';
import { NotFoundError } from '../../../src/domain/error/general-errors.js';

describe('makeGetTopDiscardedCardLogic', () => {
  const mockGetTopDiscardedCardDB = jest.fn();
  const getTopDiscardedCardLogic = makeGetTopDiscardedCardLogic(mockGetTopDiscardedCardDB);

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('returns CredentialError if idGameRule is missing', async () => {
    const result = await getTopDiscardedCardLogic(null);

    expect(result.isLeft).toBe(true);
    expect(result.value.type).toBe('CredentialError');
  });

  test('returns NotFoundError if no top discarded card is found', async () => {
    mockGetTopDiscardedCardDB.mockResolvedValue(null);

    const result = await getTopDiscardedCardLogic('gameRule1');

    expect(mockGetTopDiscardedCardDB).toHaveBeenCalledWith('gameRule1');
    expect(result.isLeft).toBe(true);
    expect(result.value.type).toBe('NotFoundError');
  });

  test('returns the top discarded card if found', async () => {
    const fakeCard = { id: 'card1', name: 'Ace of Spades' };
    mockGetTopDiscardedCardDB.mockResolvedValue(fakeCard);

    const result = await getTopDiscardedCardLogic('gameRule1');

    expect(mockGetTopDiscardedCardDB).toHaveBeenCalledWith('gameRule1');
    expect(result.isRight).toBe(true);
    expect(result.value).toEqual(fakeCard);
  });
});
