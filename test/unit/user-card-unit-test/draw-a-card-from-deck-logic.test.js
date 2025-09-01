import { makeDrawACardFromDeckLogic } from "../../../src/domain/logic/userCard/draw-a-card-from-deck-logic.js";
import { jest } from "@jest/globals";

jest.unstable_mockModule("../../../src/domain/utils/validate-data.js", () => ({
  validateData: jest.fn(() => true)
}));
const validateDataModule = await import("../../../src/domain/utils/validate-data.js");

describe("drawACardFromDeckLogic", () => {
  let mockDB;
  let logic;

  beforeEach(() => {
    mockDB = {
      getUserByUserNameDB: jest.fn(),
      getAllCardsDB: jest.fn(),
      getAllDiscardedCardsDB: jest.fn(),
      getUserCardsByIdGameRule: jest.fn(),
      addTurnHistoryDB: jest.fn(),
      addCardToPlayerHand: jest.fn(),
      getUserCardsByUserAndRuleDB: jest.fn(),
      getTopDiscardedCardDB: jest.fn(),
      getCardByIdDB: jest.fn(),
    };
    logic = makeDrawACardFromDeckLogic(mockDB);
    jest.clearAllMocks();
  });

  test("retorna Left si los datos son inválidos", async () => {
    validateDataModule.validateData.mockReturnValue(false);
    const data = { player: "A", idGameRule: 1 };
    const result = await logic(data);
    expect(result.isLeft).toBe(true);
    expect(result.value.type).toBe("NotFoundError");
  });

  test("retorna Left si el usuario no existe", async () => {
    mockDB.getUserByUserNameDB.mockResolvedValue(null);
    const data = { player: "A", idGameRule: 1 };
    const result = await logic(data);
    expect(result.isLeft).toBe(true);
    expect(result.value.type).toBe("NotFoundError");
  });

  test("retorna Right sin sacar carta si ya tiene carta válida", async () => {
    mockDB.getUserByUserNameDB.mockResolvedValue({ idUser: 1, userName: "A" });
    mockDB.getTopDiscardedCardDB.mockResolvedValue({ idCard: 10 });
    mockDB.getCardByIdDB.mockResolvedValue({ color: "Red", value: "5" });
    mockDB.getUserCardsByUserAndRuleDB.mockResolvedValue([{ idCard: 1 }]);
    
    const data = { player: "A", idGameRule: 1 };
    const result = await logic(data);
    expect(result.isRight).toBe(true);
    expect(result.value.cardDrawn).toBe("None");
  });

  test("retorna Right y saca carta si no tiene carta válida", async () => {
    mockDB.getUserByUserNameDB.mockResolvedValue({ idUser: 1, userName: "A" });
    mockDB.getTopDiscardedCardDB.mockResolvedValue({ idCard: 10 });
    mockDB.getCardByIdDB.mockResolvedValueOnce({ color: "Red", value: "5" }) // topDiscard
                      .mockResolvedValue({ color: "Green", value: "7" }); // user cards
    mockDB.getUserCardsByUserAndRuleDB.mockResolvedValue([{ idCard: 1 }]);
    mockDB.getAllCardsDB.mockResolvedValue([{ idCard: 2, color: "Blue", value: "9" }]);
    mockDB.getAllDiscardedCardsDB.mockResolvedValue([]);
    mockDB.getUserCardsByIdGameRule.mockResolvedValue([]);
    mockDB.addCardToPlayerHand.mockResolvedValue(true);
    mockDB.addTurnHistoryDB.mockResolvedValue(true);

    const data = { player: "A", idGameRule: 1 };
    const result = await logic(data);
    expect(result.isRight).toBe(true);
    expect(result.value.cardDrawn).not.toBe("None");
    expect(mockDB.addCardToPlayerHand).toHaveBeenCalledTimes(1);
    expect(mockDB.addTurnHistoryDB).toHaveBeenCalledTimes(1);
  });
});
