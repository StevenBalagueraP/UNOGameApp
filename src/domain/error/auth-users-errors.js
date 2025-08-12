export const InvalidEmailError = (value) => ({
    type: 'InvalidEmailError',
    message: `Invalid email: ${value}`,
    value,
    status: 400
  });

export const UserAlreadyExistsError = (value) => ({
    type: 'UserAlreadyExistsError',
    message: `User email ${value.email} already exists`,
    value,
    status: 409
});

export const UserCreationError = (value) => ({
    type: 'UserCreationError',
    message: 'Error creating user',
    value,
    status: 500
});

export const UserNotFoundError = (value) => ({
    type: 'UserNotFoundError',
    message: `User with id ${value} not found`,
    value,
    status: 404
});

export const InvalidPasswordError = (value) => ({
    type: 'InvalidPasswordError',
    message: 'Invalid password',
    value,
    status: 401
});