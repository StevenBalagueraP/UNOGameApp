import {
    makePlayACardLogic,
    makeSayUnoLogic,
    makeChallengeUnoLogic,
    makeEndTurnLogic,
    makeEndGameLogic,
    makeGetGameStatusLogic,
    makeViewOwnCardsLogic,
    makeViewGameHistoryLogic,
    makeViewScoresLogic,
    makeMultiplayerLogic
  } from "../../../src/domain/logic/userCard/user-card-logic.js";

  import { jest } from "@jest/globals";
  
  describe("Game Logic Tests", () => {
  
    describe("playACardLogic", () => {
      let logic;
      let mockDB;
  
      beforeEach(() => {
        mockDB = {
          getCardByIdDB: jest.fn(),
          getTopDiscardedCardDB: jest.fn(),
          getUserByUserNameDB: jest.fn(),
          getUserCardsByUserAndRuleDB: jest.fn(),
          getCardsByIdDB: jest.fn(),
          addTurnHistoryDB: jest.fn(),
          deleteUserCardByIdDB: jest.fn(),
          createDiscardPileDB: jest.fn()
        };
        logic = makePlayACardLogic(mockDB);
      });
  
      test("Left si datos inválidos", async () => {
        const result = await logic({});
        expect(result.isLeft).toBe(true);
      });
  
      test("Right si carta jugada es válida", async () => {
        mockDB.getTopDiscardedCardDB.mockResolvedValue({ idCard: 1 });
        mockDB.getCardByIdDB.mockResolvedValue({ color: "Green", value: "7", idCard: 1 });
        mockDB.getUserByUserNameDB.mockResolvedValue({ idUser: 1 });
        mockDB.getUserCardsByUserAndRuleDB.mockResolvedValue([{ idCard: 2 }]);
        mockDB.getCardsByIdDB.mockResolvedValue([{ color: "Green", value: "7", idCard: 2 }]);
        mockDB.addTurnHistoryDB.mockResolvedValue(true);
        mockDB.createDiscardPileDB.mockResolvedValue(true);
        mockDB.deleteUserCardByIdDB.mockResolvedValue(true);
  
        const result = await logic({ player: "Ana", cardPlayed: "Green 7", idGameRule: 1 });
  
        expect(result.isRight).toBe(true);
        expect(result.value.message).toBe("Card played successfully.");
      });
    });
  
    describe("sayUnoLogic", () => {
      const logic = makeSayUnoLogic();
  
      test("Left si datos inválidos", async () => {
        const result = await logic({});
        expect(result.isLeft).toBe(true);
      });
  
      test("Left si acción no es Say UNO", async () => {
        const result = await logic({ player: "Ana", action: "Skip" });
        expect(result.isLeft).toBe(true);
      });
  
      test("Right si acción es Say UNO", async () => {
        const result = await logic({ player: "Ana", action: "Say UNO" });
        expect(result.isRight).toBe(true);
        expect(result.value.message).toContain("Ana said UNO");
      });
    });
  
    describe("challengeUnoLogic", () => {
      const logic = makeChallengeUnoLogic();
  
      test("Left si datos inválidos", async () => {
        const result = await logic({});
        expect(result.isLeft).toBe(true);
      });
  
      test("Right si desafío válido", async () => {
        const result = await logic({ challenger: "Ana", challengedPlayer: "Bob" });
        expect(result.isRight).toBe(true);
        expect(result.value.message).toContain("challenged Bob");
        expect(result.value.penalty).toContain("Bob must draw 2 cards");
      });
    });
  
    describe("endTurnLogic", () => {
      const logic = makeEndTurnLogic();
  
      test("Left si datos inválidos", async () => {
        const result = await logic({});
        expect(result.isLeft).toBe(true);
      });
  
      test("Right al jugar carta", async () => {
        const result = await logic({ player: "Ana", action: "play-card", card: "Green 7" });
        expect(result.isRight).toBe(true);
        expect(result.value.message).toContain("Ana played Green 7");
      });
  
      test("Right al robar carta", async () => {
        const result = await logic({ player: "Ana", action: "draw-card" });
        expect(result.isRight).toBe(true);
        expect(result.value.message).toContain("drew a card");
      });
  
      test("Left acción inválida", async () => {
        const result = await logic({ player: "Ana", action: "invalid-action" });
        expect(result.isLeft).toBe(true);
      });
    });
  
    describe("endGameLogic", () => {
      const logic = makeEndGameLogic();
  
      test("Right si juego sigue", async () => {
        const result = await logic({ players: { Ana: 2, Bob: 1 } });
        expect(result.isRight).toBe(true);
        expect(result.value.message).toContain("still ongoing");
      });
  
      test("Right si hay ganador", async () => {
        const result = await logic({ players: { Ana: 0, Bob: 1 } });
        expect(result.isRight).toBe(true);
        expect(result.value.message).toContain("Ana has won the game");
      });
    });
  
    describe("getGameStatusLogic", () => {
      const logic = makeGetGameStatusLogic();
  
      test("Right con estado de juego", async () => {
        const result = await logic({});
        expect(result.isRight).toBe(true);
        expect(result.value.currentPlayer).toBe("Player1");
      });
    });
  
    describe("viewOwnCardsLogic", () => {
      const logic = makeViewOwnCardsLogic();
  
      test("Right con cartas propias", async () => {
        const result = await logic({});
        expect(result.isRight).toBe(true);
        expect(result.value.hand).toContain("Red 3");
      });
    });
  
    describe("viewGameHistoryLogic", () => {
      const logic = makeViewGameHistoryLogic();
  
      test("Right con historial de juego", async () => {
        const result = await logic({});
        expect(result.isRight).toBe(true);
        expect(result.value.history.length).toBeGreaterThan(0);
      });
    });
  
    describe("viewScoresLogic", () => {
      const logic = makeViewScoresLogic();
  
      test("Right con puntajes", async () => {
        const result = await logic({});
        expect(result.isRight).toBe(true);
        expect(result.value.scores.Player1).toBe(15);
      });
    });
  
    describe("multiplayerLogic", () => {
      const logic = makeMultiplayerLogic();
  
      test("Right si un jugador se une", async () => {
        const result = await logic({ action: "join", playerName: "Ana" });
        expect(result.isRight).toBe(true);
        expect(result.value.players).toContain("Ana");
      });
  
      test("Left si acción inválida", async () => {
        const result = await logic({ action: "invalid" });
        expect(result.isLeft).toBe(true);
      });
    });
  
  });
  