import { jest } from "@jest/globals";

const validateDataModule = await jest.unstable_mockModule(
  "../../../src/domain/utils/validate-data.js",
  () => ({ validateData: jest.fn() })
);

const getCountCardsByUserModule = await jest.unstable_mockModule(
  "../../../src/domain/utils/get-count-cards-by-user.js",
  () => ({ getCountCardsByUser: jest.fn() })
);

const drawAvailableCardModule = await jest.unstable_mockModule(
  "../../../src/domain/utils/draw-available-card.js",
  () => ({ drawAvailableCard: jest.fn() })
);

const increaseCurrentPlayerLogicModule = await jest.unstable_mockModule(
  "../../../src/domain/logic/increaseCurrentPlayerLogic.js",
  () => ({ increaseCurrentPlayerIndexLogic: jest.fn() })
);

const { makeChallengeAnotherPlayerLogic } = await import(
  "../../../src/domain/logic/userCard/chagenge-another-player.js"
);

const { validateData } = await import("../../../src/domain/utils/validate-data.js");
const { getCountCardsByUser } = await import("../../../src/domain/utils/get-count-cards-by-user.js");
const { drawAvailableCard } = await import("../../../src/domain/utils/draw-available-card.js");
const { increaseCurrentPlayerIndexLogic } = await import(
  "../../../src/domain/logic/increaseCurrentPlayerLogic.js"
);

describe("challengeAnotherPlayerLogic", () => {
  let logic, mockDB;

  beforeEach(() => {
    mockDB = {
      getUserByUserNameDB: jest.fn(),
      getUserCardsByUserAndRuleDB: jest.fn(),
      getTurnHistoryByActionDB: jest.fn(),
      getAllCardsDB: jest.fn(),
      getAllDiscardedCardsDB: jest.fn(),
      getUserCardsByIdGameRule: jest.fn(),
      addCardToPlayerHand: jest.fn(),
      incrementCurrentPlayerIndex: jest.fn(),
      getPlayersByIdPlayerGameManager: jest.fn(),
      getGameRuleByIdDB: jest.fn(),
      patchCurrentPlayerGameRule: jest.fn(),
    };

    logic = makeChallengeAnotherPlayerLogic(mockDB);
    jest.clearAllMocks();
  });

  test("retorna Left si validateData falla", async () => {
    validateData.mockReturnValue(false);
    const data = { challenger: "A", challengedPlayer: "B" };
    const result = await logic(data);

    expect(result.isLeft).toBe(true);
    expect(result.value.type).toBe("CredentialError"); // <- modificado aquí
  });

  test("challenge fallido: jugador tiene más de 1 carta", async () => {
    validateData.mockReturnValue(true);
    mockDB.getUserByUserNameDB.mockResolvedValueOnce({ idUser: 1, userName: "A" });
    mockDB.getUserByUserNameDB.mockResolvedValueOnce({ idUser: 2, userName: "B" });
    mockDB.getUserCardsByUserAndRuleDB.mockResolvedValue([{ idCard: 1 }, { idCard: 2 }]);
    getCountCardsByUser.mockReturnValue({ 2: 2 });

    const data = { challenger: "A", challengedPlayer: "B", idGameRule: 1 };
    const result = await logic(data);

    expect(result.isRight).toBe(true);
    expect(result.value.message).toMatch(/has more than 1 card/);
  });

  test("challenge exitoso: jugador tenía 1 carta y no dijo UNO", async () => {
    validateData.mockReturnValue(true);
    mockDB.getUserByUserNameDB.mockResolvedValueOnce({ idUser: 1, userName: "A" });
    mockDB.getUserByUserNameDB.mockResolvedValueOnce({ idUser: 2, userName: "B" });
    mockDB.getUserCardsByUserAndRuleDB.mockResolvedValue([{ idCard: 1 }]);
    getCountCardsByUser.mockReturnValue({ 2: 1 });
    mockDB.getTurnHistoryByActionDB.mockResolvedValue(false);
    mockDB.getAllCardsDB.mockResolvedValue([{ idCard: 10 }, { idCard: 11 }]);
    mockDB.getAllDiscardedCardsDB.mockResolvedValue([{ idCard: 5 }]);
    mockDB.getUserCardsByIdGameRule.mockResolvedValue([]);
    drawAvailableCard.mockReturnValue({ idCard: 10 });
    mockDB.addCardToPlayerHand.mockResolvedValue(true);
    increaseCurrentPlayerIndexLogic.mockResolvedValue(2);

    const data = { challenger: "A", challengedPlayer: "B", idGameRule: 1 };
    const result = await logic(data);

    expect(result.isRight).toBe(true);
    expect(result.value.message.message).toMatch(/Challenge successful/);
  });

  test("retorna Left si addCardToPlayerHand falla", async () => {
    validateData.mockReturnValue(true);
    mockDB.getUserByUserNameDB.mockResolvedValueOnce({ idUser: 1, userName: "A" });
    mockDB.getUserByUserNameDB.mockResolvedValueOnce({ idUser: 2, userName: "B" });
    mockDB.getUserCardsByUserAndRuleDB.mockResolvedValue([{ idCard: 1 }]);
    getCountCardsByUser.mockReturnValue({ 2: 1 });
    mockDB.getTurnHistoryByActionDB.mockResolvedValue(false);
    mockDB.getAllCardsDB.mockResolvedValue([{ idCard: 10 }]);
    mockDB.getAllDiscardedCardsDB.mockResolvedValue([]);
    mockDB.getUserCardsByIdGameRule.mockResolvedValue([]);
    drawAvailableCard.mockReturnValue({ idCard: 10 });
    mockDB.addCardToPlayerHand.mockResolvedValue(false);

    const data = { challenger: "A", challengedPlayer: "B", idGameRule: 1 };
    const result = await logic(data);

    expect(result.isLeft).toBe(true);
    expect(result.value.type).toBe("ServerError"); // <- modificado aquí
  });
});
