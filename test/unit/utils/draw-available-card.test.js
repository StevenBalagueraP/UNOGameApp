import { drawAvailableCard } from "../../../src/domain/utils/draw-available-card.js";
import { SPECIAL_VALUE_CARDS_FIELDS } from "../../../src/domain/utils/constants/required-fields.js";
import { jest } from "@jest/globals";

describe("drawAvailableCard", () => {
  afterEach(() => {
    jest.restoreAllMocks(); // restaura Math.random original
  });

  test("should return a normal card if its occurrence is less than 2", () => {
    const cards = [
      { idCard: 1, value: "Red 5" },
      { idCard: 2, value: "Blue 7" }
    ];
    const totalCardOcurrences = { 1: 0, 2: 0 };

    jest.spyOn(Math, "random").mockReturnValue(0); // siempre elige index 0

    const card = drawAvailableCard(cards, totalCardOcurrences);

    expect(card).toEqual({ idCard: 1, value: "Red 5" });
  });

  test("should return a special card if its occurrence is less than 4", () => {
    const cards = [
      { idCard: 3, value: "Wild" }, // special
    ];
    const totalCardOcurrences = { 3: 2 };

    jest.spyOn(Math, "random").mockReturnValue(0); // siempre elige index 0

    const card = drawAvailableCard(cards, totalCardOcurrences);

    expect(SPECIAL_VALUE_CARDS_FIELDS).toContain(card.value);
    expect(card).toEqual({ idCard: 3, value: "Wild" });
  });

  test("should retry until it finds a valid card", () => {
    const cards = [
      { idCard: 4, value: "Red 1" },   // invalid, reached limit
      { idCard: 5, value: "Blue 2" }   // valid
    ];
    const totalCardOcurrences = { 4: 2, 5: 0 };

    // primera vez devuelve índice 0 (no válido), luego índice 1 (válido)
    let callCount = 0;
    jest.spyOn(Math, "random").mockImplementation(() => {
      return callCount++ === 0 ? 0 : 0.9; // 0 → card[0], 0.9 → card[1]
    });

    const card = drawAvailableCard(cards, totalCardOcurrences);

    expect(card).toEqual({ idCard: 5, value: "Blue 2" });
  });
});
