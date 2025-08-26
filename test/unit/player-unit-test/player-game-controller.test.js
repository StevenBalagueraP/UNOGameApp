import { makeCreatePlayerController, makeGetPlayerByIdController, makeUpdatePlayerController, makeDeletePlayerController } from "../../../src/presentation/controllers/player-controller.js";
import { Either } from "../../../src/domain/utils/monad-logic.js";
import { jest } from "@jest/globals";

describe("Player Controllers", () => {
  let req, res, next;

  beforeEach(() => {
    req = { params: {}, body: {}, user: { idUser: "user1" } };
    res = { status: jest.fn().mockReturnThis(), json: jest.fn(), send: jest.fn() };
    next = jest.fn();
  });

  describe("createPlayerController", () => {
    test("should call next with error if result is Left", async () => {
      const createPlayerLogic = jest.fn().mockResolvedValue(Either.Left({ status: 400, message: "Error" }));
      const controller = makeCreatePlayerController({ createPlayerLogic });

      await controller(req, res, next);

      expect(next).toHaveBeenCalledWith(expect.objectContaining({ status: 400, message: "Error" }));
    });

    test("should return 201 with player if result is Right", async () => {
      const player = { id: "p1", name: "John" };
      const createPlayerLogic = jest.fn().mockResolvedValue(Either.Right(player));
      const controller = makeCreatePlayerController({ createPlayerLogic });

      await controller(req, res, next);

      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith(player);
    });
  });

  describe("getPlayerByIdController", () => {
    test("should call next with error if result is Left", async () => {
      const getPlayerByIdLogic = jest.fn().mockResolvedValue(Either.Left({ status: 404, message: "Not found" }));
      const controller = makeGetPlayerByIdController({ getPlayerByIdLogic });

      req.params.id = "p1";
      await controller(req, res, next);

      expect(next).toHaveBeenCalledWith(expect.objectContaining({ status: 404, message: "Not found" }));
    });

    test("should return 200 with player if result is Right", async () => {
      const player = { id: "p1", name: "John" };
      const getPlayerByIdLogic = jest.fn().mockResolvedValue(Either.Right(player));
      const controller = makeGetPlayerByIdController({ getPlayerByIdLogic });

      req.params.id = "p1";
      await controller(req, res, next);

      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith(player);
    });
  });

  describe("updatePlayerController", () => {
    test("should call next with error if result is Left", async () => {
      const updatePlayerLogic = jest.fn().mockResolvedValue(Either.Left({ status: 400, message: "Invalid data" }));
      const controller = makeUpdatePlayerController({ updatePlayerLogic });

      req.params.id = "p1";
      await controller(req, res, next);

      expect(next).toHaveBeenCalledWith(expect.objectContaining({ status: 400, message: "Invalid data" }));
    });

    test("should return 200 with updated player if result is Right", async () => {
      const updatedPlayer = { id: "p1", name: "John Updated" };
      const updatePlayerLogic = jest.fn().mockResolvedValue(Either.Right(updatedPlayer));
      const controller = makeUpdatePlayerController({ updatePlayerLogic });

      req.params.id = "p1";
      await controller(req, res, next);

      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith(updatedPlayer);
    });
  });

  describe("deletePlayerController", () => {
    test("should call next with error if result is Left", async () => {
      const deletePlayerLogic = jest.fn().mockResolvedValue(Either.Left({ status: 404, message: "Not found" }));
      const controller = makeDeletePlayerController({ deletePlayerLogic });

      req.params.id = "p1";
      await controller(req, res, next);

      expect(next).toHaveBeenCalledWith(expect.objectContaining({ status: 404, message: "Not found" }));
    });

    test("should return 204 if result is Right", async () => {
      const deletePlayerLogic = jest.fn().mockResolvedValue(Either.Right("Player deleted"));
      const controller = makeDeletePlayerController({ deletePlayerLogic });

      req.params.id = "p1";
      await controller(req, res, next);

      expect(res.status).toHaveBeenCalledWith(204);
      expect(res.send).toHaveBeenCalled();
    });
  });
});
