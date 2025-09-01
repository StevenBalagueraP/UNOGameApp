import { makeNextTurnLogic } from "../../../src/domain/logic/userCard/next-turn-logic.js";

describe("nextTurnLogic", () => {
  let logic;

  beforeEach(() => {
    logic = makeNextTurnLogic();
  });

  test("retorna Left si no hay jugadores", async () => {
    const result = await logic({ players: [], currentPlayerIndex: 0 });
    expect(result.isLeft).toBe(true);
    expect(result.value.status).toBe(400);
    expect(result.value.message).toBe("No players provided");
  });

  test("retorna Left si currentPlayerIndex es inválido", async () => {
    const players = ["Ana", "Luis"];
    const result = await logic({ players, currentPlayerIndex: -1 });
    expect(result.isLeft).toBe(true);
    expect(result.value.status).toBe(400);
    expect(result.value.message).toBe("Invalid currentPlayerIndex");

    const result2 = await logic({ players, currentPlayerIndex: 2 });
    expect(result2.isLeft).toBe(true);
    expect(result2.value.status).toBe(400);
  });

  test("retorna Right con el siguiente jugador", async () => {
    const players = ["Ana", "Luis", "Juan"];
    const result = await logic({ players, currentPlayerIndex: 1 });
    expect(result.isRight).toBe(true);
    expect(result.value.nextPlayer).toBe("Juan");
    expect(result.value.nextPlayerIndex).toBe(2);
  });
});
