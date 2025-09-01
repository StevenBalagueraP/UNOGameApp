import { makePlaySkipCardLogic } from "../../../src/domain/logic/userCard/skip-card-logic.js";

describe("playSkipCardLogic", () => {
  let logic;

  beforeEach(() => {
    logic = makePlaySkipCardLogic();
  });

  test("retorna Left si no se proporcionan jugadores", async () => {
    const result = await logic({ cardPlayed: { idCard: 1 }, players: [], currentPlayerIndex: 0, direction: "clockwise" });
    expect(result.isLeft).toBe(true);
    expect(result.value).toEqual({ status: 400, message: "No players provided" });
  });

  test("retorna Left si no se jugó ninguna carta", async () => {
    const result = await logic({ cardPlayed: null, players: ["Ana", "Maria"], currentPlayerIndex: 0, direction: "clockwise" });
    expect(result.isLeft).toBe(true);
    expect(result.value).toEqual({ status: 400, message: "No card played" });
  });

  test("retorna Right con nextPlayer, nextPlayerIndex y skippedPlayer correctamente", async () => {
    const players = ["Ana", "Sofia", "Maria"];
    const result = await logic({ cardPlayed: { idCard: 5 }, players, currentPlayerIndex: 0, direction: "clockwise" });

    expect(result.isRight).toBe(true);
    expect(result.value).toEqual({
      nextPlayerIndex: 0,
      nextPlayer: "Maria",
      skippedPlayer: "Sofia"
    });
  });

  test("funciona aunque currentPlayerIndex sea diferente de 0", async () => {
    const players = ["Ana", "Sofia", "Maria"];
    const result = await logic({ cardPlayed: { idCard: 7 }, players, currentPlayerIndex: 1, direction: "clockwise" });

    expect(result.isRight).toBe(true);
    expect(result.value).toEqual({
      nextPlayerIndex: 0,
      nextPlayer: "Maria",
      skippedPlayer: "Sofia"
    });
  });
});
