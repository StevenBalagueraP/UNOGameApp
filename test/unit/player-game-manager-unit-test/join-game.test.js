import { makeJoinPlayerToTheGameLogic } from '../../../src/domain/logic/player-game-manager-logic.js';
import { jest } from '@jest/globals';

describe('makeJoinPlayerToTheGameLogic', () => {
  let createPlayerGameManagerDB;
  let getGameRuleByIdDB;
  let getPlayerGameManagerByIdsDB;
  let joinPlayerToTheGame;

  beforeEach(() => {
    createPlayerGameManagerDB = jest.fn();
    getGameRuleByIdDB = jest.fn();
    getPlayerGameManagerByIdsDB = jest.fn();
    joinPlayerToTheGame = makeJoinPlayerToTheGameLogic(
      createPlayerGameManagerDB,
      getGameRuleByIdDB,
      getPlayerGameManagerByIdsDB
    );
  });

  test('400 si faltan idUser o idGameRule', async () => {
    const data = { idUser: null, idGameRule: null };
    const result = await joinPlayerToTheGame(data);

    expect(result).toEqual({
      ok: false,
      status: 400,
      message: "Invalid data provided"
    });
    expect(getGameRuleByIdDB).not.toHaveBeenCalled();
    expect(getPlayerGameManagerByIdsDB).not.toHaveBeenCalled();
    expect(createPlayerGameManagerDB).not.toHaveBeenCalled();
  });

  test('404 si no existe la regla de juego', async () => {
    getGameRuleByIdDB.mockResolvedValue(null);

    const data = { idUser: 1, idGameRule: 100 };
    const result = await joinPlayerToTheGame(data);

    expect(result).toEqual({
      ok: false,
      status: 404,
      message: `Game Rule with id ${data.idGameRule} not found`
    });
    expect(getGameRuleByIdDB).toHaveBeenCalledWith(data.idGameRule);
    expect(getPlayerGameManagerByIdsDB).not.toHaveBeenCalled();
    expect(createPlayerGameManagerDB).not.toHaveBeenCalled();
  });

  test('409 si jugador ya está unido', async () => {
    getGameRuleByIdDB.mockResolvedValue({ idGameRule: 100 });
    getPlayerGameManagerByIdsDB.mockResolvedValue({ idUser: 1, idGameRule: 100 });

    const data = { idUser: 1, idGameRule: 100 };
    const result = await joinPlayerToTheGame(data);

    expect(result).toEqual({
      ok: false,
      status: 409,
      message: "Player is already joined to the game"
    });
    expect(getGameRuleByIdDB).toHaveBeenCalledWith(data.idGameRule);
    expect(getPlayerGameManagerByIdsDB).toHaveBeenCalledWith(data.idUser, data.idGameRule);
    expect(createPlayerGameManagerDB).not.toHaveBeenCalled();
  });

  test('500 si falla la creación del jugador', async () => {
    getGameRuleByIdDB.mockResolvedValue({ idGameRule: 100 });
    getPlayerGameManagerByIdsDB.mockResolvedValue(null);
    createPlayerGameManagerDB.mockResolvedValue(null);

    const data = { idUser: 1, idGameRule: 100 };
    const result = await joinPlayerToTheGame(data);

    expect(result).toEqual({
      ok: false,
      status: 500,
      message: "Failed to create player game manager"
    });
    expect(createPlayerGameManagerDB).toHaveBeenCalledWith(data);
  });

  test('200 éxito al unir jugador a juego', async () => {
    getGameRuleByIdDB.mockResolvedValue({ idGameRule: 100 });
    getPlayerGameManagerByIdsDB.mockResolvedValue(null);
    createPlayerGameManagerDB.mockResolvedValue({ idUser: 1, idGameRule: 100 });

    const data = { idUser: 1, idGameRule: 100 };
    const result = await joinPlayerToTheGame(data);

    expect(result).toEqual({
      ok: true,
      message: "user join to the game succesfully"
    });
    expect(createPlayerGameManagerDB).toHaveBeenCalledWith(data);
  });
});
