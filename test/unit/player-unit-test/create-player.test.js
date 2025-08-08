import { makeCreatePlayerLogic } from '../../../src/domain/logic/player-logic.js';
import { jest } from '@jest/globals';

describe('createPlayerLogic', () => {
  let createPlayerDBMock;
  let createPlayerLogic;

  beforeEach(() => {
    createPlayerDBMock = jest.fn(); // mock de la DB
    createPlayerLogic = makeCreatePlayerLogic({ createPlayerDB: createPlayerDBMock });
  });

  it('crea un jugador correctamente cuando los datos son válidos', async () => {
    const input = { name: 'Steven', age: 25, email: 'steven@example.com' };
    const fakeCreatedPlayer = { id: 1, ...input };

    createPlayerDBMock.mockResolvedValue(fakeCreatedPlayer);

    const result = await createPlayerLogic(input);

    expect(result).toEqual({ ok: true, value: fakeCreatedPlayer });
    expect(createPlayerDBMock).toHaveBeenCalledWith(input);
  });

  it('retorna error si falta el nombre', async () => {
    const input = { age: 25, email: 'steven@example.com' };
    const result = await createPlayerLogic(input);

    expect(result.ok).toBe(false);
    expect(result.status).toBe(400);
    expect(result.message).toBe("Missing required player data");
    expect(createPlayerDBMock).not.toHaveBeenCalled();
  });

  it('retorna error si falta la edad', async () => {
    const input = { name: 'Steven', email: 'steven@example.com' };
    const result = await createPlayerLogic(input);

    expect(result.ok).toBe(false);
    expect(result.status).toBe(400);
    expect(result.message).toBe("Missing required player data");
    expect(createPlayerDBMock).not.toHaveBeenCalled();
  });

  it('retorna error si falta el email', async () => {
    const input = { name: 'Steven', age: 25 };
    const result = await createPlayerLogic(input);

    expect(result.ok).toBe(false);
    expect(result.status).toBe(400);
    expect(result.message).toBe("Missing required player data");
    expect(createPlayerDBMock).not.toHaveBeenCalled();
  });
});