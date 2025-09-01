import { getCountCardOcurrences } from "../../../src/domain/utils/count-card-ocurrences"; // ajusta la ruta

describe("getCountCardOcurrences", () => {
  test("should initialize all cards with count 0 when no discarded or given cards", () => {
    const cards = [{ idCard: 1 }, { idCard: 2 }, { idCard: 3 }];
    const discarded = [];
    const given = [];

    const result = getCountCardOcurrences(cards, discarded, given);

    expect(result).toEqual({ 1: 0, 2: 0, 3: 0 });
  });

  test("should count discarded cards correctly", () => {
    const cards = [{ idCard: 1 }, { idCard: 2 }];
    const discarded = [{ idCard: 1 }, { idCard: 1 }];
    const given = [];

    const result = getCountCardOcurrences(cards, discarded, given);

    expect(result).toEqual({ 1: 2, 2: 0 });
  });

  test("should count given cards correctly", () => {
    const cards = [{ idCard: 1 }, { idCard: 2 }];
    const discarded = [];
    const given = [{ idCard: 2 }, { idCard: 2 }];

    const result = getCountCardOcurrences(cards, discarded, given);

    expect(result).toEqual({ 1: 0, 2: 2 });
  });

  test("should count both discarded and given cards", () => {
    const cards = [{ idCard: 1 }, { idCard: 2 }, { idCard: 3 }];
    const discarded = [{ idCard: 1 }, { idCard: 3 }];
    const given = [{ idCard: 2 }, { idCard: 3 }];

    const result = getCountCardOcurrences(cards, discarded, given);

    expect(result).toEqual({ 1: 1, 2: 1, 3: 2 });
  });

  test("should ignore cards not in the original cards array", () => {
    const cards = [{ idCard: 1 }];
    const discarded = [{ idCard: 2 }];
    const given = [];

    const result = getCountCardOcurrences(cards, discarded, given);

    expect(result).toEqual({ 1: 0 });
  });

  test("should return empty object when no cards provided", () => {
    const cards = [];
    const discarded = [{ idCard: 1 }];
    const given = [{ idCard: 2 }];

    const result = getCountCardOcurrences(cards, discarded, given);

    expect(result).toEqual({});
  });
});
