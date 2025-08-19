import { jest } from '@jest/globals';
import { makeCreateGameLogic, makeGetGameByIdLogic, makeUpdateGameByIdLogic, makeDeeleteGameByIdLogic } from "../../../src/domain/logic/game-logic.js";
import { Either } from "../../../src/domain/logic/monad-logic.js";
import { CredentialError } from "../../../src/domain/error/credential-errors.js";
import { ServerError, NotFoundError } from "../../../src/domain/error/general-errors.js";

describe("makeCreateGameLogic", () => {
  let mockCreateGameDB;
  let createGameLogic;

  beforeEach(() => {
    mockCreateGameDB = jest.fn();
    createGameLogic = makeCreateGameLogic(mockCreateGameDB);
  });

  test("should return CredentialError if required fields are missing", async () => {
    const invalidData = { name: "Halo" }; 

    const result = await createGameLogic(invalidData);

    expect(result.isLeft).toBe(true);
    expect(result.value).toEqual(CredentialError(invalidData));
    expect(mockCreateGameDB).not.toHaveBeenCalled();
  });

  test("should return ServerError if createGameDB fails (returns null)", async () => {
    const validData = { name: "Halo", gender: "FPS", platform: "Xbox" };
    mockCreateGameDB.mockResolvedValueOnce(null);

    const result = await createGameLogic(validData);

    expect(result.isLeft).toBe(true);
    expect(result.value).toEqual(ServerError("Game", validData));
    expect(mockCreateGameDB).toHaveBeenCalledWith(validData);
  });

  test("should return created game if createGameDB succeeds", async () => {
    const validData = { name: "Halo", gender: "FPS", platform: "Xbox" };
    const createdGame = { id: 1, ...validData };
    mockCreateGameDB.mockResolvedValueOnce(createdGame);

    const result = await createGameLogic(validData);

    expect(result.isRight).toBe(true);
    expect(result.value).toEqual(createdGame);
    expect(mockCreateGameDB).toHaveBeenCalledWith(validData);
  });
});

/// hhhh

describe("makeGetGameByIdLogic", () => {
  let mockGetGameByIdDB;
  let getGameByIdLogic;

  beforeEach(() => {
    mockGetGameByIdDB = jest.fn();
    getGameByIdLogic = makeGetGameByIdLogic(mockGetGameByIdDB);
  });

  test("should return CredentialError if id is missing", async () => {
    const result = await getGameByIdLogic(null);

    expect(result.isLeft).toBe(true);
    expect(result.value).toEqual(CredentialError({ id: null }));
    expect(mockGetGameByIdDB).not.toHaveBeenCalled();
  });

  test("should return NotFoundError if game does not exist", async () => {
    mockGetGameByIdDB.mockResolvedValueOnce(null);

    const result = await getGameByIdLogic("123");

    expect(result.isLeft).toBe(true);
    expect(result.value).toEqual(NotFoundError("Game", "123"));
    expect(mockGetGameByIdDB).toHaveBeenCalledWith("123");
  });

  test("should return game when found", async () => {
    const fakeGame = { id: "123", name: "Halo", platform: "Xbox" };
    mockGetGameByIdDB.mockResolvedValueOnce(fakeGame);

    const result = await getGameByIdLogic("123");

    expect(result.isRight).toBe(true);
    expect(result.value).toEqual(fakeGame);
    expect(mockGetGameByIdDB).toHaveBeenCalledWith("123");
  });
});

/// hhh

describe("makeUpdateGameByIdLogic", () => {
  let mockUpdateGameById;
  let updateGameByIdLogic;

  beforeEach(() => {
    mockUpdateGameById = jest.fn();
    updateGameByIdLogic = makeUpdateGameByIdLogic(mockUpdateGameById);
  });

  test("should return CredentialError if id is missing or data is invalid", async () => {
    const invalidData = { name: "Halo" }; // faltan gender y platform
    let result = await updateGameByIdLogic(null, invalidData);
    expect(result.isLeft).toBe(true);
    expect(result.value).toEqual(CredentialError(invalidData));

    result = await updateGameByIdLogic("123", invalidData);
    expect(result.isLeft).toBe(true);
    expect(result.value).toEqual(CredentialError(invalidData));

    expect(mockUpdateGameById).not.toHaveBeenCalled();
  });

  test("should return ServerError if updateGameById returns null", async () => {
    const validData = { name: "Halo", gender: "FPS", platform: "Xbox" };
    mockUpdateGameById.mockResolvedValueOnce(null);

    const result = await updateGameByIdLogic("123", validData);

    expect(result.isLeft).toBe(true);
    expect(result.value).toEqual(ServerError("Game", validData));
    expect(mockUpdateGameById).toHaveBeenCalledWith("123", validData);
  });

  test("should return updated game if updateGameById succeeds", async () => {
    const validData = { name: "Halo", gender: "FPS", platform: "Xbox" };
    const updatedGame = { id: "123", ...validData };
    mockUpdateGameById.mockResolvedValueOnce(updatedGame);

    const result = await updateGameByIdLogic("123", validData);

    expect(result.isRight).toBe(true);
    expect(result.value).toEqual(updatedGame);
    expect(mockUpdateGameById).toHaveBeenCalledWith("123", validData);
  });
});

// vvvv

describe("makeDeeleteGameByIdLogic", () => {
  let mockDeleteGameById;
  let mockGetGameByIdDB;
  let deleteGameByIdLogic;

  beforeEach(() => {
    mockDeleteGameById = jest.fn();
    mockGetGameByIdDB = jest.fn();
    deleteGameByIdLogic = makeDeeleteGameByIdLogic(mockDeleteGameById, mockGetGameByIdDB);
  });

  test("should return CredentialError if id is missing", async () => {
    const result = await deleteGameByIdLogic(null);

    expect(result.isLeft).toBe(true);
    expect(result.value).toEqual(CredentialError({ id: null }));
    expect(mockGetGameByIdDB).not.toHaveBeenCalled();
    expect(mockDeleteGameById).not.toHaveBeenCalled();
  });

  test("should return NotFoundError if game does not exist", async () => {
    mockGetGameByIdDB.mockResolvedValueOnce(null);

    const result = await deleteGameByIdLogic("123");

    expect(result.isLeft).toBe(true);
    expect(result.value).toEqual(NotFoundError("Game", "123"));
    expect(mockGetGameByIdDB).toHaveBeenCalledWith("123");
    expect(mockDeleteGameById).not.toHaveBeenCalled();
  });

  test("should return deleted game if game exists", async () => {
    const fakeGame = { id: "123", name: "Halo", platform: "Xbox" };
    mockGetGameByIdDB.mockResolvedValueOnce(fakeGame);
    mockDeleteGameById.mockResolvedValueOnce(fakeGame);

    const result = await deleteGameByIdLogic("123");

    expect(result.isRight).toBe(true);
    expect(result.value).toEqual(fakeGame);
    expect(mockGetGameByIdDB).toHaveBeenCalledWith("123");
    expect(mockDeleteGameById).toHaveBeenCalledWith("123");
  });
});