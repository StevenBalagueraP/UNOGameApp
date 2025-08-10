import {
    makeCreatePlayerController,
    makeGetPlayerByIdController,
    makeUpdatePlayerController,
    makeDeletePlayerController
  } from "../../../src/presentation/controllers/player-controller.js";
import { jest } from "@jest/globals";
  
  describe("Player Controllers", () => {
  
    let req, res, next;
  
    beforeEach(() => {
      req = { params: {}, body: {} };
      res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn().mockReturnThis(),
        send: jest.fn().mockReturnThis()
      };
      next = jest.fn();
    });
  
    describe("createPlayerController", () => {
      it("should create a player successfully", async () => {
        const createPlayerLogic = jest.fn().mockResolvedValue({ ok: true, value: { id: 1 } });
        const controller = makeCreatePlayerController({ createPlayerLogic });
  
        req.body = { name: "John" };
        await controller(req, res, next);
  
        expect(createPlayerLogic).toHaveBeenCalledWith({ name: "John" });
        expect(res.status).toHaveBeenCalledWith(201);
        expect(res.json).toHaveBeenCalledWith({ id: 1 });
      });
  
      it("should call next with error if creation fails", async () => {
        const error = { ok: false, status: 400, message: "Invalid data" };
        const createPlayerLogic = jest.fn().mockResolvedValue(error);
        const controller = makeCreatePlayerController({ createPlayerLogic });
  
        req.body = { name: "" };
        await controller(req, res, next);
  
        expect(next).toHaveBeenCalledWith({
          status: 400,
          message: "Invalid data"
        });
      });
    });
  
    describe("getPlayerByIdController", () => {
      it("should return a player successfully", async () => {
        const getPlayerByIdLogic = jest.fn().mockResolvedValue({ ok: true, value: { id: 1, name: "John" } });
        const controller = makeGetPlayerByIdController({ getPlayerByIdLogic });
  
        req.params.id = "1";
        await controller(req, res, next);
  
        expect(getPlayerByIdLogic).toHaveBeenCalledWith("1");
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith({ id: 1, name: "John" });
      });
  
      it("should call next with error if player not found", async () => {
        const error = { ok: false, status: 404, message: "Not found" };
        const getPlayerByIdLogic = jest.fn().mockResolvedValue(error);
        const controller = makeGetPlayerByIdController({ getPlayerByIdLogic });
  
        req.params.id = "999";
        await controller(req, res, next);
  
        expect(next).toHaveBeenCalledWith({
          status: 404,
          message: "Not found"
        });
      });
    });
  
    describe("updatePlayerController", () => {
      it("should update a player successfully", async () => {
        const updatePlayerLogic = jest.fn().mockResolvedValue({ ok: true, value: { id: 1, name: "Updated" } });
        const controller = makeUpdatePlayerController({ updatePlayerLogic });
  
        req.params.id = "1";
        req.body = { name: "Updated" };
        await controller(req, res, next);
  
        expect(updatePlayerLogic).toHaveBeenCalledWith("1", { name: "Updated" });
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith({ id: 1, name: "Updated" });
      });
  
      it("should call next with error if update fails", async () => {
        const error = { ok: false, status: 400, message: "Invalid update" };
        const updatePlayerLogic = jest.fn().mockResolvedValue(error);
        const controller = makeUpdatePlayerController({ updatePlayerLogic });
  
        req.params.id = "1";
        req.body = { name: "" };
        await controller(req, res, next);
  
        expect(next).toHaveBeenCalledWith({
          status: 400,
          message: "Invalid update"
        });
      });
    });
  
    describe("deletePlayerController", () => {
      it("should delete a player successfully", async () => {
        const deletePlayerLogic = jest.fn().mockResolvedValue({ ok: true });
        const controller = makeDeletePlayerController({ deletePlayerLogic });
  
        req.params.id = "1";
        await controller(req, res, next);
  
        expect(deletePlayerLogic).toHaveBeenCalledWith("1");
        expect(res.status).toHaveBeenCalledWith(204);
        expect(res.send).toHaveBeenCalled();
      });
  
      it("should call next with error if deletion fails", async () => {
        const error = { ok: false, status: 404, message: "Not found" };
        const deletePlayerLogic = jest.fn().mockResolvedValue(error);
        const controller = makeDeletePlayerController({ deletePlayerLogic });
  
        req.params.id = "999";
        await controller(req, res, next);
  
        expect(next).toHaveBeenCalledWith({
          status: 404,
          message: "Not found"
        });
      });
    });
  });
  