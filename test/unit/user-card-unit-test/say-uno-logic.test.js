import { makeSayUNOLogic } from "../../../src/domain/logic/userCard/say-uno-logic.js";
import { jest } from "@jest/globals";

describe("sayUNOLogic", () => {
  let mockDB;
  let logic;

  beforeEach(() => {
    mockDB = {
      getUserCardsByIdGameRule: jest.fn(),
      getUserByUserNameDB: jest.fn(),
      addTurnHistoryDB: jest.fn(),
      getTurnHistoryByActionDB: jest.fn(),
      getUserByIdDB: jest.fn(),
    };

    logic = makeSayUNOLogic(mockDB);
    jest.clearAllMocks();
  });

  test("retorna Left si los datos son inválidos", async () => {
    const result = await logic({});
    expect(result.isLeft).toBe(true);
  });

  test("retorna Left si el usuario no existe", async () => {
    mockDB.getUserByUserNameDB.mockResolvedValue(null);
    const result = await logic({ player: "Ana", action: "Say UNO", idGameRule: 1 });
    expect(result.isLeft).toBe(true);
  });

  test("mensaje correcto si jugador dice UNO correctamente", async () => {
    mockDB.getUserByUserNameDB.mockResolvedValue({ idUser: 1, userName: "Ana" });
    mockDB.getUserCardsByIdGameRule.mockResolvedValue([{ idUser: 1, idCard: 10 }]);
    mockDB.getTurnHistoryByActionDB.mockResolvedValue(false);
    mockDB.addTurnHistoryDB.mockResolvedValue(true);

    const result = await logic({ player: "Ana", action: "Say UNO", idGameRule: 1 });

    expect(result.isRight).toBe(true);
    expect(result.value.message).toBe("Ana said UNO successfully.");
    expect(mockDB.addTurnHistoryDB).toHaveBeenCalled();
  });

  test("mensaje si jugador tiene 1 carta pero no dice UNO", async () => {
    mockDB.getUserByUserNameDB.mockResolvedValue({ idUser: 1, userName: "Ana" });
    mockDB.getUserCardsByIdGameRule.mockResolvedValue([{ idUser: 1, idCard: 10 }]);

    const result = await logic({ player: "Ana", action: "Skip", idGameRule: 1 });

    expect(result.isRight).toBe(true);
    expect(result.value.message).toBe("Ana must to say: UNO");
  });

  test("mensaje si otro jugador debe decir UNO", async () => {
    mockDB.getUserByUserNameDB.mockResolvedValue({ idUser: 1, userName: "Ana" });
    mockDB.getUserCardsByIdGameRule.mockResolvedValue([{ idUser: 2, idCard: 10 }]);
    mockDB.getUserByIdDB.mockResolvedValue({ idUser: 2, userName: "Bob" });

    const result = await logic({ player: "Ana", action: "Say UNO", idGameRule: 1 });

    expect(result.isRight).toBe(true);
    expect(result.value.message).toBe("Bob must say UNO.");
  });
});
