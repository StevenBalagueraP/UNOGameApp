import { Either, Maybe } from '../../../src/domain/logic/monad-logic.js';
import { jest } from '@jest/globals';

describe('Either', () => {
  describe('Left', () => {
    const left = Either.Left('error');

    test('should have isLeft true and isRight false', () => {
      expect(left.isLeft).toBe(true);
      expect(left.isRight).toBe(false);
    });

    test('map should return the same Left', () => {
      const result = left.map(x => x + '!');
      expect(result.isLeft).toBe(true);
      expect(result.value).toBe('error');
    });

    test('flatMap should return the same Left', () => {
      const result = left.flatMap(x => Either.Right(x + '!'));
      expect(result.isLeft).toBe(true);
      expect(result.value).toBe('error');
    });

    test('fold should call leftFn with value', () => {
      const leftFn = jest.fn();
      const rightFn = jest.fn();
      left.fold(leftFn, rightFn);
      expect(leftFn).toHaveBeenCalledWith('error');
      expect(rightFn).not.toHaveBeenCalled();
    });

    test('getOrElse should return default value', () => {
      expect(left.getOrElse('default')).toBe('default');
    });
  });

  describe('Right', () => {
    const right = Either.Right(10);

    test('should have isLeft false and isRight true', () => {
      expect(right.isLeft).toBe(false);
      expect(right.isRight).toBe(true);
    });

    test('map should apply function and return Right', () => {
      const result = right.map(x => x * 2);
      expect(result.isRight).toBe(true);
      expect(result.value).toBe(20);
    });

    test('flatMap should apply function and return result', () => {
      const result = right.flatMap(x => Either.Right(x * 3));
      expect(result.isRight).toBe(true);
      expect(result.value).toBe(30);
    });

    test('fold should call rightFn with value', () => {
      const leftFn = jest.fn();
      const rightFn = jest.fn();
      right.fold(leftFn, rightFn);
      expect(rightFn).toHaveBeenCalledWith(10);
      expect(leftFn).not.toHaveBeenCalled();
    });

    test('getOrElse should return the value itself', () => {
      expect(right.getOrElse(0)).toBe(10);
    });
  });
});

describe('Maybe', () => {
  describe('Nothing', () => {
    const nothing = Maybe.Nothing();

    test('should have isNothing true and isSomething false', () => {
      expect(nothing.isNothing).toBe(true);
      expect(nothing.isSomething).toBe(false);
    });

    test('map should return Nothing', () => {
      const result = nothing.map(x => x + '!');
      expect(result.isNothing).toBe(true);
    });

    test('flatMap should return Nothing', () => {
      const result = nothing.flatMap(x => Maybe.Something(x + '!'));
      expect(result.isNothing).toBe(true);
    });

    test('fold should call nothingFn', () => {
      const nothingFn = jest.fn();
      const somethingFn = jest.fn();
      nothing.fold(nothingFn, somethingFn);
      expect(nothingFn).toHaveBeenCalled();
      expect(somethingFn).not.toHaveBeenCalled();
    });

    test('getOrElse should return default value', () => {
      expect(nothing.getOrElse('default')).toBe('default');
    });
  });

  describe('Something', () => {
    const something = Maybe.Something(5);

    test('should have isNothing false and isSomething true', () => {
      expect(something.isNothing).toBe(false);
      expect(something.isSomething).toBe(true);
    });

    test('map should apply function and return Something', () => {
      const result = something.map(x => x * 2);
      expect(result.isSomething).toBe(true);
      expect(result.value).toBe(10);
    });

    test('flatMap should apply function and return result', () => {
      const result = something.flatMap(x => Maybe.Something(x + 3));
      expect(result.isSomething).toBe(true);
      expect(result.value).toBe(8);
    });

    test('fold should call somethingFn with value', () => {
      const nothingFn = jest.fn();
      const somethingFn = jest.fn();
      something.fold(nothingFn, somethingFn);
      expect(somethingFn).toHaveBeenCalledWith(5);
      expect(nothingFn).not.toHaveBeenCalled();
    });

    test('getOrElse should return the value itself', () => {
      expect(something.getOrElse(0)).toBe(5);
    });
  });

  describe('fromNullable', () => {
    test('should return Nothing for null or undefined', () => {
      expect(Maybe.fromNullable(null).isNothing).toBe(true);
      expect(Maybe.fromNullable(undefined).isNothing).toBe(true);
    });

    test('should return Something for non-null values', () => {
      const val = 'hello';
      const maybe = Maybe.fromNullable(val);
      expect(maybe.isSomething).toBe(true);
      expect(maybe.value).toBe(val);
    });
  });
});
