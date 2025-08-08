import { jest } from "@jest/globals";

jest.unstable_mockModule("bcrypt", () => ({
  default: {
    hash: jest.fn(),
    compare: jest.fn(),
  }
}));


const bcrypt = (await import("bcrypt")).default;
const { makeCreateUserLogic } = await import("../../../src/domain/logic/user-logic.js");

describe("makeCreateUserLogic", () => {
  const createUserDB = jest.fn();
  const getUserByEmailDB = jest.fn();
  const createUser = makeCreateUserLogic({ createUserDB, getUserByEmailDB });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("Faltan campos obligatorios", async () => {
    const result = await createUser({ userName: "test" });
    expect(result).toEqual({
      ok: false,
      status: 400,
      message: expect.stringContaining("Missing required fields"),
    });
  });

  test("Usuario ya existe", async () => {
    bcrypt.hash.mockResolvedValueOnce("hashedpass");
    getUserByEmailDB.mockResolvedValueOnce({ id: 1 });

    const result = await createUser({
      userName: "test",
      password: "1234",
      email: "test@mail.com",
    });

    expect(result.status).toBe(409);
    expect(result.ok).toBe(false);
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

    expect(result.ok).toBe(true);
    expect(createUserDB).toHaveBeenCalled();
  });
});
