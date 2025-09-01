import { makeDrawCardLogic } from "../../../src/domain/logic/userCard/draw-card-deck-logic.js";

describe("drawCardLogic", () => {
  let logic;

  beforeEach(() => {
    logic = makeDrawCardLogic();
  });

  test("retorna Left si playerHand o deck no son arrays", async () => {
    const result = await logic({ playerHand: "notArray", deck: [], currentCard: "red_5" });
    expect(result.isLeft).toBe(true);
    expect(result.value.status).toBe(400);
  });

  test("retorna Left si currentCard es inválido", async () => {
    const result = await logic({ playerHand: [], deck: ["red_5"], currentCard: null });
    expect(result.isLeft).toBe(true);
    expect(result.value.status).toBe(400);
  });

  test("retorna Right con carta jugable si hay coincidencia de color o valor", async () => {
    const playerHand = ["blue_2"];
    const deck = ["green_3", "red_5"];
    const currentCard = "red_7";

    const result = await logic({ playerHand, deck, currentCard });
    expect(result.isRight).toBe(true);
    expect(result.value.drawnCard).toBe("red_5");
    expect(result.value.playable).toBe(true);
    expect(result.value.newHand).toContain("red_5");
  });

  test("retorna Right con carta jugable wild", async () => {
    const playerHand = ["blue_2"];
    const deck = ["wild_0"];
    const currentCard = "red_7";

    const result = await logic({ playerHand, deck, currentCard });
    expect(result.isRight).toBe(true);
    expect(result.value.drawnCard).toBe("wild_0");
    expect(result.value.playable).toBe(true);
  });

  test("retorna Right si no hay carta jugable en el deck", async () => {
    const playerHand = ["blue_2"];
    const deck = ["green_3", "yellow_4"];
    const currentCard = "red_7";

    const result = await logic({ playerHand, deck, currentCard });
    expect(result.isRight).toBe(true);
    expect(result.value.playable).toBe(false);
    expect(result.value.drawnCard).toBe("yellow_4"); // última carta robada
    expect(result.value.newHand).toContain("green_3");
    expect(result.value.newHand).toContain("yellow_4");
  });
});
