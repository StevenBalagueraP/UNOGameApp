import { jest } from "@jest/globals";

jest.unstable_mockModule("bcrypt", () => ({
  default: {
    hash: jest.fn(),
    compare: jest.fn(),
  }
}));

const bcrypt = (await import("bcrypt")).default;
const { makeCreateUserLogic } = await import("../../../src/domain/logic/user-logic.js");
const { CredentialError } = await import("../../../src/domain/error/credential-errors.js");
const { UserAlreadyExistsError, UserCreationError } = await import("../../../src/domain/error/auth-users-errors.js");

describe("makeCreateUserLogic (con Either)", () => {
  const createUserDB = jest.fn();
  const getUserByEmailDB = jest.fn();
  const createUser = makeCreateUserLogic({ createUserDB, getUserByEmailDB });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("Faltan campos obligatorios", async () => {
    const result = await createUser({ userName: "test" });

    expect(result.isLeft).toBe(true);
    expect(result.value).toEqual(CredentialError({ userName: "test" }));
    expect(result.value.status).toBe(400);
  });

  test("Usuario ya existe", async () => {
    bcrypt.hash.mockResolvedValueOnce("hashedpass");
    getUserByEmailDB.mockResolvedValueOnce({ id: 1 });

    const result = await createUser({
      userName: "test",
      password: "1234",
      email: "test@mail.com",
    });

    expect(result.isLeft).toBe(true);
    expect(result.value).toEqual(UserAlreadyExistsError({
      userName: "test",
      password: "1234",
      email: "test@mail.com"
    }));
    expect(result.value.status).toBe(409);
  });

  test("Error al crear usuario", async () => {
    bcrypt.hash.mockResolvedValueOnce("hashedpass");
    getUserByEmailDB.mockResolvedValueOnce(null);
    createUserDB.mockResolvedValueOnce(null); // simulamos fallo en creación

    const result = await createUser({
      userName: "test",
      password: "1234",
      email: "test@mail.com",
    });

    expect(result.isLeft).toBe(true);
    expect(result.value.type).toBe("UserCreationError");
  });

  test("Usuario creado correctamente", async () => {
    bcrypt.hash.mockResolvedValueOnce("hashedpass");
    getUserByEmailDB.mockResolvedValueOnce(null);
    createUserDB.mockResolvedValueOnce({ id: 1, userName: "test" });

    const result = await createUser({
      userName: "test",
      password: "1234",
      email: "test@mail.com",
    });

    expect(result.isRight).toBe(true);
    expect(result.value).toEqual({
      createdUser: { id: 1, userName: "test" }
    });
  });
});
