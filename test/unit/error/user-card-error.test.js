import { ThereAreNotSuficientCards } from "../../../src/domain/error/user-card-error.js";

describe("ThereAreNotSuficientCards Error", () => {
  test("devuelve el objeto correcto con el value pasado", () => {
    const value = 5;
    const error = ThereAreNotSuficientCards(value);

    expect(error).toEqual({
      type: "ThereAreNotSuficientCards",
      message: "There are not sufficient cards for the value",
      value,
      status: 400
    });
  });
});
