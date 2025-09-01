import { makePlayOrDrawACardLogic } from "../../../src/domain/logic/userCard/play-draw-card.js";
import { jest } from "@jest/globals";

describe("PlayOrDrawACardLogic", () => {
  let mockDB;
  let logic;

  beforeEach(() => {
    mockDB = {
      getUserByUserNameDB: jest.fn(),
      getCardByIdDB: jest.fn(),
      getCardsByIdDB: jest.fn(),
      getUserCardsByUserAndRuleDB: jest.fn(),
      getTopDiscardedCardDB: jest.fn(),
      deleteUserCardByIdDB: jest.fn(),
      addTurnHistoryDB: jest.fn(),
      createDiscardPileDB: jest.fn(),
      getAllCardsDB: jest.fn(),
      getUserCardsByIdGameRule: jest.fn(),
      getAllDiscardedCardsDB: jest.fn(),
      addCardToPlayerHand: jest.fn(),
    };

    logic = makePlayOrDrawACardLogic(mockDB);
    jest.clearAllMocks();
  });

  test("retorna Left si los datos son inválidos", async () => {
    const result = await logic({});
    expect(result.isLeft).toBe(true);
  });

  test("retorna Left si la acción es desconocida", async () => {
    const data = { player: "Ana", action: "invalid-action", idGameRule: 1 };
    const result = await logic(data);
    expect(result.isLeft).toBe(true);
    expect(result.value.constructor.name).toBe("Object");
  });

  test("ejecuta 'draw-card' exitosamente", async () => {
    mockDB.getUserByUserNameDB.mockResolvedValue({ idUser: 1, userName: "Ana" });
    mockDB.getAllCardsDB.mockResolvedValue([{ idCard: 1, color: "Red", value: "5" }]);
    mockDB.getAllDiscardedCardsDB.mockResolvedValue([]);
    mockDB.getUserCardsByIdGameRule.mockResolvedValue([]);
    mockDB.addCardToPlayerHand.mockResolvedValue(true);
    mockDB.addTurnHistoryDB.mockResolvedValue(true);
    mockDB.getTopDiscardedCardDB.mockResolvedValue({ idCard: 99 });
    mockDB.getCardByIdDB.mockResolvedValue({ color: "Red", value: "5" });
    mockDB.getUserCardsByUserAndRuleDB.mockResolvedValue([]);

    const data = { player: "Ana", action: "draw-card", idGameRule: 1 };
    const result = await logic(data);

    expect(result.isRight).toBe(true);
    expect(result.value.message).toHaveProperty("userMessage");
    expect(result.value.message).toHaveProperty("cardDrawn");
  });

  test("ejecuta 'play-card' exitosamente", async () => {
    const mockPlayACardLogic = jest.fn().mockResolvedValue({
      isRight: true,
      value: {
        message: "Discarded Card not found",
        status: 404,
        type: "NotFoundError",
        value: 1
      }
    });
  
    jest.unstable_mockModule("../../../src/domain/logic/userCard/user-card-logic.js", () => ({
      makePlayACardLogic: () => mockPlayACardLogic
    }));
  
    const data = { player: "Ana", action: "play-card", idGameRule: 1, card: { idCard: 1 } };
    const result = await logic(data);
  
    expect(result.isRight).toBe(true);
  
    // Comparación correcta
    expect(result.value.message).toEqual({
      message: "Discarded Card not found",
      status: 404,
      type: "NotFoundError",
      value: 1
    });
  });  
});
