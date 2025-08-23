export const Either = {
    Left: (value) => ({
      isLeft: true,
      isRight: false,
      value,
      map: () => Either.Left(value),
      flatMap: () => Either.Left(value),
      fold: (leftFn, rightFn) => leftFn(value),
      getOrElse: (defaultValue) => defaultValue
    }),
    
    Right: (value) => ({
      isLeft: false,
      isRight: true,
      value,
      map: (fn) => Either.Right(fn(value)),
      flatMap: (fn) => fn(value),
      fold: (leftFn, rightFn) => rightFn(value),
      getOrElse: (defaultValue) => value
    })
};

export const Maybe = {
    Nothing: () => ({
        isNothing: true,
        isSomething: false,
        map: () => Maybe.Nothing(),
        flatMap: () => Maybe.Nothing(),
        fold: (nothingFn, somethingFn) => nothingFn(),
        getOrElse: (defaultValue) => defaultValue
    }),

    Something: (value) => ({
        isNothing: false,
        isSomething: true,
        value,
        map: (fn) => Maybe.Something(fn(value)),
        flatMap: (fn) => fn(value),
        fold: (nothingFn, somethingFn) => somethingFn(value),
        getOrElse: (defaultValue) => value
    }),

    fromNullable: (value) => 
        value == null ? Maybe.Nothing() : Maybe.Something(value)
};

