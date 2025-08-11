import { makeGetTopDiscardedCardController } from "../../../src/presentation/controllers/discard-card-controller.js"; 
import { jest } from "@jest/globals";

describe("getTopDiscardedCardController", () => {
  let req, res, next;

  beforeEach(() => {
    req = { params: {} };
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
    next = jest.fn();
  });

  it("debe responder 200 y devolver el valor cuando ok = true", async () => {
    const getTopDiscardedCardLogic = jest.fn().mockResolvedValue({
      ok: true,
      value: { id: "card-123", color: "red" }
    });

    req.params.id = "game-1";
    const controller = makeGetTopDiscardedCardController({ getTopDiscardedCardLogic });
    await controller(req, res, next);

    expect(getTopDiscardedCardLogic).toHaveBeenCalledWith("game-1");
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({ id: "card-123", color: "red" });
  });

  it("debe llamar a next con error cuando ok = false", async () => {
    const getTopDiscardedCardLogic = jest.fn().mockResolvedValue({
      ok: false,
      status: 404,
      message: "No discarded cards found"
    });

    req.params.id = "game-1";
    const controller = makeGetTopDiscardedCardController({ getTopDiscardedCardLogic });
    await controller(req, res, next);

    expect(next).toHaveBeenCalledWith({
      status: 404,
      message: "No discarded cards found"
    });
  });
});
