import { Either, Maybe } from "../../../src/domain/utils/monad-logic.js";

describe("Either", () => {
  test("Left should keep value and ignore map", () => {
    const left = Either.Left("error");

    const mapped = left.map(x => x + " ignored");

    expect(mapped.isLeft).toBe(true);
    expect(mapped.value).toBe("error");
    expect(left.fold(err => `fail: ${err}`, x => `success: ${x}`)).toBe("fail: error");
    expect(left.getOrElse("default")).toBe("default");
  });

  test("Right should apply map and keep Right", () => {
    const right = Either.Right(5);

    const mapped = right.map(x => x * 2);

    expect(mapped.isRight).toBe(true);
    expect(mapped.value).toBe(10);
    expect(right.fold(err => `fail: ${err}`, x => `success: ${x}`)).toBe("success: 5");
    expect(right.getOrElse("default")).toBe(5);
  });

  test("flatMap with Right should unwrap and return new Either", () => {
    const right = Either.Right(3);

    const result = right.flatMap(x => Either.Right(x + 7));

    expect(result.isRight).toBe(true);
    expect(result.value).toBe(10);
  });

  test("flatMap with Left should return Left unchanged", () => {
    const left = Either.Left("bad");

    const result = left.flatMap(x => Either.Right(x + 1));

    expect(result.isLeft).toBe(true);
    expect(result.value).toBe("bad");
  });
});

describe("Maybe", () => {
  test("Nothing should ignore map and always return Nothing", () => {
    const nothing = Maybe.Nothing();

    const mapped = nothing.map(x => x + 1);

    expect(mapped.isNothing).toBe(true);
    expect(nothing.fold(() => "empty", x => `has: ${x}`)).toBe("empty");
    expect(nothing.getOrElse("default")).toBe("default");
  });

  test("Something should apply map and keep value", () => {
    const something = Maybe.Something(10);

    const mapped = something.map(x => x * 2);

    expect(mapped.isSomething).toBe(true);
    expect(mapped.value).toBe(20);
    expect(something.fold(() => "empty", x => `has: ${x}`)).toBe("has: 10");
    expect(something.getOrElse("default")).toBe(10);
  });

  test("flatMap with Something should unwrap and return new Maybe", () => {
    const something = Maybe.Something("hi");

    const result = something.flatMap(x => Maybe.Something(x + " there"));

    expect(result.isSomething).toBe(true);
    expect(result.value).toBe("hi there");
  });

  test("flatMap with Nothing should stay Nothing", () => {
    const nothing = Maybe.Nothing();

    const result = nothing.flatMap(x => Maybe.Something(x + "!"));

    expect(result.isNothing).toBe(true);
  });

  test("fromNullable should return Nothing for null or undefined", () => {
    expect(Maybe.fromNullable(null).isNothing).toBe(true);
    expect(Maybe.fromNullable(undefined).isNothing).toBe(true);
  });

  test("fromNullable should return Something for non-null value", () => {
    const maybeVal = Maybe.fromNullable(42);

    expect(maybeVal.isSomething).toBe(true);
    expect(maybeVal.value).toBe(42);
  });
});
