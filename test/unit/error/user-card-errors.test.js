import { IsNotInUserHand } from "../../../src/domain/error/user-card-errors.js";

describe("IsNotInUserHand Error", () => {
  test("devuelve el objeto correcto con el value pasado", () => {
    const value = 42;
    const error = IsNotInUserHand(value);

    expect(error).toEqual({
      type: "IsNotInUserHand",
      message: `The card with id ${value} is not in the user's hand`,
      value,
      status: 400
    });
  });
});