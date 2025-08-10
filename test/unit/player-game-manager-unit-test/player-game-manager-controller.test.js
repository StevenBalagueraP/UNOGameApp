// test/unit/game-controller.test.js
import {
    makeJoinPlayerToTheGameController,
    makeStartGameController,
    makeLeaveGameController,
    makeFinishGameController,
    makeGetPlayersGameController
  } from "../../../src/presentation/controllers/player-game-manager-controller.js";
import { jest } from "@jest/globals";
  
  describe("Game Controllers", () => {
    let req, res, next;
  
    beforeEach(() => {
      req = { body: {}, params: {}, user: { idUser: "user123" } };
      res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn().mockReturnThis(),
        send: jest.fn().mockReturnThis()
      };
      next = jest.fn();
    });
  
    describe("joinPlayerToTheGameController", () => {
      it("should join player to the game successfully", async () => {
        const joinPlayerToTheGameLogic = jest.fn().mockResolvedValue({ ok: true, message: "Joined" });
        const controller = makeJoinPlayerToTheGameController({ joinPlayerToTheGameLogic });
  
        req.body = { idGameRule: "game1" };
        await controller(req, res, next);
  
        expect(joinPlayerToTheGameLogic).toHaveBeenCalledWith({ idGameRule: "game1", idUser: "user123" });
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith({ message: "Joined" });
      });
  
      it("should call next with error if join fails", async () => {
        const error = { ok: false, status: 400, message: "Error joining" };
        const joinPlayerToTheGameLogic = jest.fn().mockResolvedValue(error);
        const controller = makeJoinPlayerToTheGameController({ joinPlayerToTheGameLogic });
  
        req.body = { idGameRule: "game1" };
        await controller(req, res, next);
  
        expect(next).toHaveBeenCalledWith({ status: 400, message: "Error joining" });
      });
    });
  
    describe("startGameController", () => {
      it("should start game successfully", async () => {
        const startGameLogic = jest.fn().mockResolvedValue({ ok: true, message: "Game started" });
        const controller = makeStartGameController({ startGameLogic });
  
        req.body = { idGameRule: "game1" };
        await controller(req, res, next);
  
        expect(startGameLogic).toHaveBeenCalledWith({ idGameRule: "game1", idUser: "user123" });
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith({ message: "Game started" });
      });
  
      it("should call next with error if start fails", async () => {
        const error = { ok: false, status: 400, message: "Cannot start" };
        const startGameLogic = jest.fn().mockResolvedValue(error);
        const controller = makeStartGameController({ startGameLogic });
  
        req.body = { idGameRule: "game1" };
        await controller(req, res, next);
  
        expect(next).toHaveBeenCalledWith({ status: 400, message: "Cannot start" });
      });
    });
  
    describe("leaveGameController", () => {
      it("should leave game successfully", async () => {
        const leaveGameLogic = jest.fn().mockResolvedValue({ ok: true, message: "Left game" });
        const controller = makeLeaveGameController({ leaveGameLogic });
  
        req.body = { idGameRule: "game1" };
        await controller(req, res, next);
  
        expect(leaveGameLogic).toHaveBeenCalledWith({ idGameRule: "game1", idUser: "user123" });
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith({ message: "Left game" });
      });
  
      it("should call next with error if leave fails", async () => {
        const error = { ok: false, status: 400, message: "Cannot leave" };
        const leaveGameLogic = jest.fn().mockResolvedValue(error);
        const controller = makeLeaveGameController({ leaveGameLogic });
  
        req.body = { idGameRule: "game1" };
        await controller(req, res, next);
  
        expect(next).toHaveBeenCalledWith({ status: 400, message: "Cannot leave" });
      });
    });
  
    describe("finishGameController", () => {
      it("should finish game successfully", async () => {
        const finishGameLogic = jest.fn().mockResolvedValue({ ok: true, message: "Game finished" });
        const controller = makeFinishGameController({ finishGameLogic });
  
        req.body = { idGameRule: "game1" };
        await controller(req, res, next);
  
        expect(finishGameLogic).toHaveBeenCalledWith({ idGameRule: "game1", idUser: "user123" });
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith({ message: "Game finished" });
      });
  
      it("should call next with error if finish fails", async () => {
        const error = { ok: false, status: 400, message: "Cannot finish" };
        const finishGameLogic = jest.fn().mockResolvedValue(error);
        const controller = makeFinishGameController({ finishGameLogic });
  
        req.body = { idGameRule: "game1" };
        await controller(req, res, next);
  
        expect(next).toHaveBeenCalledWith({ status: 400, message: "Cannot finish" });
      });
    });
  
    describe("getPlayersGameController", () => {
      it("should get players of a game successfully", async () => {
        const getPlayersGameLogic = jest.fn().mockResolvedValue({ ok: true, data: [{ id: 1, name: "John" }] });
        const controller = makeGetPlayersGameController({ getPlayersGameLogic });
  
        req.params.idGameRule = "game1";
        await controller(req, res, next);
  
        expect(getPlayersGameLogic).toHaveBeenCalledWith("game1");
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith([{ id: 1, name: "John" }]);
      });
  
      it("should call next with error if retrieval fails", async () => {
        const error = { ok: false, status: 404, message: "Game not found" };
        const getPlayersGameLogic = jest.fn().mockResolvedValue(error);
        const controller = makeGetPlayersGameController({ getPlayersGameLogic });
  
        req.params.idGameRule = "game1";
        await controller(req, res, next);
  
        expect(next).toHaveBeenCalledWith({ status: 404, message: "Game not found" });
      });
    });
  });
  