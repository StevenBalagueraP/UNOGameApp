import { makeGetPlayersGameLogic } from '../../../src/domain/logic/player-game-manager-logic.js';
import { jest } from '@jest/globals';

describe('makeGetPlayersGameLogic', () => {
  let getPlayersByIdPlayerGameManager;
  let getUsersByIdsDB;
  let getPlayersGameLogic;

  beforeEach(() => {
    getPlayersByIdPlayerGameManager = jest.fn();
    getUsersByIdsDB = jest.fn();
    getPlayersGameLogic = makeGetPlayersGameLogic(getPlayersByIdPlayerGameManager, getUsersByIdsDB);
    jest.clearAllMocks();
  });

  test('Error si falta idGameRule', async () => {
    const result = await getPlayersGameLogic(null);
    expect(result).toEqual({
      ok: false,
      status: 400,
      message: "Invalid idGameRule provided"
    });
  });

  test('Error si no hay jugadores para ese idGameRule', async () => {
    getPlayersByIdPlayerGameManager.mockResolvedValue(null);
    let result = await getPlayersGameLogic(5);
    expect(result).toEqual({
      ok: false,
      status: 404,
      message: "No players found for this game rule"
    });

    getPlayersByIdPlayerGameManager.mockResolvedValue([]);
    result = await getPlayersGameLogic(5);
    expect(result).toEqual({
      ok: false,
      status: 404,
      message: "No players found for this game rule"
    });

    expect(getPlayersByIdPlayerGameManager).toHaveBeenCalledTimes(2);
    expect(getPlayersByIdPlayerGameManager).toHaveBeenCalledWith(5);
  });

  test('Retorna lista de usernames correctamente', async () => {
    const fakePlayers = [
      { idUser: 10 },
      { idUser: 20 },
      { idUser: 30 },
      { idUser: 55 },
      { idUser: 60 },
      { idUser: 70 },
      { idUser: 80 },
      { idUser: 90 }
    ];
    getPlayersByIdPlayerGameManager.mockResolvedValue(fakePlayers);

    const fakeUsers = [
      { userName: 'Alice' },
      { userName: 'Bob' },
      { userName: 'Charlie' },
      { userName: 'Dave' },
      { userName: 'Eve' },
      { userName: 'Frank' },
      { userName: 'Grace' },
      { userName: 'Heidi' }
    ];
    getUsersByIdsDB.mockResolvedValue(fakeUsers);

    const result = await getPlayersGameLogic(100);

    expect(result).toEqual({
      ok: true,
      data: {
        gameId: 100,
        players: ['Alice', 'Bob', 'Charlie', 'Dave', 'Eve', 'Frank', 'Grace', 'Heidi']
      }
    });

    expect(getPlayersByIdPlayerGameManager).toHaveBeenCalledWith(100);
    expect(getUsersByIdsDB).toHaveBeenCalledWith([10, 20, 30, 55, 60, 70, 80, 90]);
  });

  test('Maneja correctamente usuarios con nombres repetidos y distintos ids', async () => {
    const fakePlayers = [
      { idUser: 1 },
      { idUser: 2 },
      { idUser: 3 }
    ];
    getPlayersByIdPlayerGameManager.mockResolvedValue(fakePlayers);

    const fakeUsers = [
      { userName: 'Alice' },
      { userName: 'Alice' },
      { userName: 'Bob' }
    ];
    getUsersByIdsDB.mockResolvedValue(fakeUsers);

    const result = await getPlayersGameLogic(200);

    expect(result).toEqual({
      ok: true,
      data: {
        gameId: 200,
        players: ['Alice', 'Alice', 'Bob']
      }
    });

    expect(getPlayersByIdPlayerGameManager).toHaveBeenCalledWith(200);
    expect(getUsersByIdsDB).toHaveBeenCalledWith([1, 2, 3]);
  });
});
