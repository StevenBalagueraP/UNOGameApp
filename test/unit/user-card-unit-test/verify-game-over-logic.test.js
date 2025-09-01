import { makeVerifyGameOverLogic } from "../../../src/domain/logic/userCard/verify-game-over-logic.js";
import { jest } from "@jest/globals";

describe("verifyGameOverLogic", () => {
  let mockDB;
  let logic;

  beforeEach(() => {
    mockDB = {
      getUserByUserNameDB: jest.fn(),
      getUserCardsByUserAndRuleDB: jest.fn(),
      getUserCardsByIdGameRule: jest.fn(),
    };
    logic = makeVerifyGameOverLogic(mockDB);
    jest.clearAllMocks();
  });

  test("retorna Left si los datos son inválidos", async () => {
    const result = await logic({});
    expect(result.isLeft).toBe(true);
  });

  test("retorna Right y mensaje de juego sigue si el jugador tiene cartas", async () => {
    mockDB.getUserByUserNameDB.mockResolvedValue({ idUser: 1, userName: "Ana" });
    mockDB.getUserCardsByUserAndRuleDB.mockResolvedValue([{ idUser: 1, idCard: 10 }]);
    mockDB.getUserCardsByIdGameRule.mockResolvedValue([]);

    const result = await logic({ player: "Ana", idGameRule: 1 });

    expect(result.isRight).toBe(true);
    expect(result.value.message).toBe("the game keep playing!!");
    expect(result.value.score).toEqual({});
  });

  test("retorna Right y mensaje de ganador si el jugador no tiene cartas", async () => {
    mockDB.getUserByUserNameDB.mockResolvedValue({ idUser: 1, userName: "Ana" });
    mockDB.getUserCardsByUserAndRuleDB.mockResolvedValue([]);
    mockDB.getUserCardsByIdGameRule.mockResolvedValue([
      { idUser: 1, idCard: 10 },
      { idUser: 2, idCard: 11 },
      { idUser: 2, idCard: 12 }
    ]);

    const result = await logic({ player: "Ana", idGameRule: 1 });

    expect(result.isRight).toBe(true);
    expect(result.value.message).toBe("Ana has won the game!");
    expect(result.value.score).toEqual({
      1: 1, // Ana tiene 1 carta en el conteo total de la partida
      2: 2  // Otro jugador tiene 2 cartas
    });
  });

  test("maneja correctamente si no hay usuarios en la partida", async () => {
    mockDB.getUserByUserNameDB.mockResolvedValue({ idUser: 1, userName: "Ana" });
    mockDB.getUserCardsByUserAndRuleDB.mockResolvedValue([]);
    mockDB.getUserCardsByIdGameRule.mockResolvedValue([]);

    const result = await logic({ player: "Ana", idGameRule: 1 });

    expect(result.isRight).toBe(true);
    expect(result.value.message).toBe("Ana has won the game!");
    expect(result.value.score).toEqual({});
  });
});
