import {
    InvalidEmailError,
    UserAlreadyExistsError,
    UserCreationError,
    UserNotFoundError,
    InvalidPasswordError
  } from "../../../src/domain/error/auth-users-errors.js";
  
  describe("User Errors", () => {
  
    test("InvalidEmailError devuelve el objeto correcto", () => {
      const value = "invalid@example.com";
      const error = InvalidEmailError(value);
      expect(error).toEqual({
        type: "InvalidEmailError",
        message: `Invalid email: ${value}`,
        value,
        status: 400
      });
    });
  
    test("UserAlreadyExistsError devuelve el objeto correcto", () => {
      const value = { email: "test@example.com" };
      const error = UserAlreadyExistsError(value);
      expect(error).toEqual({
        type: "UserAlreadyExistsError",
        message: `User email ${value.email} already exists`,
        value,
        status: 409
      });
    });
  
    test("UserCreationError devuelve el objeto correcto", () => {
      const value = { email: "test@example.com" };
      const error = UserCreationError(value);
      expect(error).toEqual({
        type: "UserCreationError",
        message: "Error creating user",
        value,
        status: 500
      });
    });
  
    test("UserNotFoundError devuelve el objeto correcto", () => {
      const value = 123;
      const error = UserNotFoundError(value);
      expect(error).toEqual({
        type: "UserNotFoundError",
        message: `User with id ${value} not found`,
        value,
        status: 404
      });
    });
  
    test("InvalidPasswordError devuelve el objeto correcto", () => {
      const value = "wrongPassword";
      const error = InvalidPasswordError(value);
      expect(error).toEqual({
        type: "InvalidPasswordError",
        message: "Invalid password",
        value,
        status: 401
      });
    });
  
  });
  