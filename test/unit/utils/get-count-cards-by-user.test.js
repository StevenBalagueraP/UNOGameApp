import { getCountCardsByUser } from "../../../src/domain/utils/get-count-cards-by-user.js";
import { jest } from "@jest/globals";

describe("getCountCardsByUser", () => {
  test("should return empty object when no cards are given", () => {
    const result = getCountCardsByUser([]);
    expect(result).toEqual({});
  });

  test("should count cards for a single user", () => {
    const cardsGivenToPlayers = [
      { idUser: 1 },
      { idUser: 1 },
      { idUser: 1 },
    ];

    const result = getCountCardsByUser(cardsGivenToPlayers);

    expect(result).toEqual({ 1: 3 });
  });

  test("should count cards for multiple users", () => {
    const cardsGivenToPlayers = [
      { idUser: 1 },
      { idUser: 2 },
      { idUser: 1 },
      { idUser: 3 },
      { idUser: 2 },
    ];

    const result = getCountCardsByUser(cardsGivenToPlayers);

    expect(result).toEqual({ 1: 2, 2: 2, 3: 1 });
  });

  test("should handle string ids as well", () => {
    const cardsGivenToPlayers = [
      { idUser: "a" },
      { idUser: "b" },
      { idUser: "a" },
    ];

    const result = getCountCardsByUser(cardsGivenToPlayers);

    expect(result).toEqual({ a: 2, b: 1 });
  });
});
