import { makePlayReverseCardLogic } from "../../../src/domain/logic/userCard/reverse-card-logic.js";

describe("playReverseCardLogic", () => {
  let logic;

  beforeEach(() => {
    logic = makePlayReverseCardLogic();
  });

  test("retorna Left si no hay jugadores", async () => {
    const result = await logic({ cardPlayed: { color: "Red", value: "Reverse" }, players: [], currentPlayerIndex: 0, direction: "clockwise" });
    expect(result.isLeft).toBe(true);
    expect(result.value).toEqual({ status: 400, message: "No players provided" });
  });

  test("retorna Left si no se jugó carta", async () => {
    const result = await logic({ cardPlayed: null, players: ["Alice", "Bob"], currentPlayerIndex: 0, direction: "clockwise" });
    expect(result.isLeft).toBe(true);
    expect(result.value).toEqual({ status: 400, message: "No card played" });
  });

  test("retorna Right con nueva dirección y siguiente jugador", async () => {
    const result = await logic({
      cardPlayed: { color: "Red", value: "Reverse" },
      players: ["Alice", "Bob", "Charlie"],
      currentPlayerIndex: 0,
      direction: "clockwise"
    });

    expect(result.isRight).toBe(true);
    expect(result.value).toEqual({
      newDirection: "counterclockwise",
      nextPlayerIndex: 1,
      nextPlayer: "Bob"
    });
  });
});
