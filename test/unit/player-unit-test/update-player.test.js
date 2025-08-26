import { makeUpdatePlayerLogic } from "../../../src/domain/logic/player-logic.js";
import { jest } from "@jest/globals";

describe("updatePlayerLogic", () => {
  let updatePlayerLogic;
  let mockUpdatePlayerById;

  beforeEach(() => {
    mockUpdatePlayerById = jest.fn();
    updatePlayerLogic = makeUpdatePlayerLogic({ updatePlayerById: mockUpdatePlayerById });
  });

  it("should return Left(CredentialError) if data is invalid", async () => {
    const invalidData = { name: "John", age: 25 }; // email faltante
    const result = await updatePlayerLogic("player1", invalidData);

    expect(result.isLeft).toBe(true);
    expect(result.value.type).toBe("CredentialError");
  });

  it("should return Left(ServerError) if updatePlayerById returns null", async () => {
    const validData = { name: "John", age: 25, email: "john@example.com" };
    mockUpdatePlayerById.mockResolvedValue(null);

    const result = await updatePlayerLogic("player1", validData);

    expect(mockUpdatePlayerById).toHaveBeenCalledWith("player1", validData);
    expect(result.isLeft).toBe(true);
    expect(result.value.type).toBe("ServerError");
  });

  it("should return Right if player is updated successfully", async () => {
    const validData = { name: "John", age: 25, email: "john@example.com" };
    const updatedPlayer = { id: "player1", ...validData };
    mockUpdatePlayerById.mockResolvedValue(updatedPlayer);

    const result = await updatePlayerLogic("player1", validData);

    expect(mockUpdatePlayerById).toHaveBeenCalledWith("player1", validData);
    expect(result.isRight).toBe(true);
    expect(result.value).toEqual(updatedPlayer);
  });
});
