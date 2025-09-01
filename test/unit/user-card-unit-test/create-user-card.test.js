import { makeCreateUserCardLogic } from "../../../src/domain/logic/userCard/create-user-card-logic.js";
import { jest } from "@jest/globals";

jest.unstable_mockModule("../../../src/domain/utils/validate-data.js", () => ({
  validateData: jest.fn(() => true)
}));

const validateDataModule = await import("../../../src/domain/utils/validate-data.js");

describe("createUserCardLogic", () => {
  let mockDB;
  let logic;

  beforeEach(() => {
    mockDB = {
      getUserByUserNameDB: jest.fn(),
      getAllCardsDB: jest.fn(),
      createUserCardDB: jest.fn(),
      createDiscardPileDB: jest.fn()
    };

    logic = makeCreateUserCardLogic(mockDB);
    jest.clearAllMocks();
  });

  test("retorna Left si los datos son inválidos", async () => {
    validateDataModule.validateData.mockReturnValue(false);
    const data = { players: ["A"], cardsPerPlayer: 1, idGameRule: 1 };
    const result = await logic(data);
    expect(result.isLeft).toBe(true);
    expect(result.value.type).toBe("NotFoundError");
  });

  test("retorna Left si un usuario no existe", async () => {
    mockDB.getUserByUserNameDB.mockResolvedValue(null);
    const data = { players: ["A"], cardsPerPlayer: 1, idGameRule: 1 };
    const result = await logic(data);
    expect(result.isLeft).toBe(true);
    expect(result.value.type).toBe("NotFoundError");
  });

  test("retorna Left si no hay suficientes cartas para repartir", async () => {
    mockDB.getUserByUserNameDB.mockResolvedValue({ idUser: 1, userName: "A" });
    mockDB.getAllCardsDB.mockResolvedValue([{ idCard: 1, color: "Red", value: "5" }]);
    const data = { players: ["A"], cardsPerPlayer: 10, idGameRule: 1 };
    const result = await logic(data);
    expect(result.isLeft).toBe(true);
    expect(result.value.type).toBe("ThereAreNotSuficientCards");
  });

  test("reparte cartas exitosamente", async () => {
    mockDB.getUserByUserNameDB.mockImplementation(username =>
      Promise.resolve({ idUser: username === "System" ? 999 : 1, userName: username })
    );

    mockDB.getAllCardsDB.mockResolvedValue([
      { idCard: 1, color: "Red", value: "5" },
      { idCard: 2, color: "Blue", value: "7" },
      { idCard: 3, color: "Wild", value: "Wild" }
    ]);

    const data = { players: ["Player1"], cardsPerPlayer: 1, idGameRule: 1 };
    const result = await logic(data);

    expect(result.isRight).toBe(true);
    expect(result.value.message).toBe("Cards dealt successfully");
    expect(result.value.players.Player1.length).toBe(1);
    expect(result.value.discardPile).toMatch(/(Red|Blue|Wild)/);
    expect(mockDB.createUserCardDB).toHaveBeenCalledTimes(1);
    expect(mockDB.createDiscardPileDB).toHaveBeenCalledTimes(1);
  });
});
