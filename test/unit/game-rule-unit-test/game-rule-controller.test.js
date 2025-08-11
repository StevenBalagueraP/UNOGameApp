import {
    makeCreateGameRuleController,
    makeGetGameStatusController,
    makeGetCurrentPlayerController
  } from "../../../src/presentation/controllers/game-rule-controller.js"; 
import { jest } from "@jest/globals";
  
  describe("Game Rule Controllers", () => {
    let req, res, next;
  
    beforeEach(() => {
      req = { params: {}, body: {}, user: { idUser: "user123" } };
      res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
        send: jest.fn()
      };
      next = jest.fn();
    });
  
    // CREATE GAME RULE
    it("createGameRuleController - éxito", async () => {
      const createGameRuleLogic = jest.fn().mockResolvedValue({
        ok: true,
        message: "Game rule created",
        value: "game123"
      });
      req.body = { name: "rule1" };
      const controller = makeCreateGameRuleController({ createGameRuleLogic });
      await controller(req, res, next);
      expect(createGameRuleLogic).toHaveBeenCalledWith({
        name: "rule1",
        idUser: "user123"
      });
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith({
        message: "Game rule created",
        game_id: "game123"
      });
    });
  
    it("createGameRuleController - error", async () => {
      const createGameRuleLogic = jest.fn().mockResolvedValue({
        ok: false,
        status: 400,
        message: "Invalid data"
      });
      const controller = makeCreateGameRuleController({ createGameRuleLogic });
      await controller(req, res, next);
      expect(next).toHaveBeenCalledWith({
        status: 400,
        message: "Invalid data"
      });
    });
  
    // GET GAME STATUS
    it("getGameStatusController - éxito", async () => {
      const getGameStatusLogic = jest.fn().mockResolvedValue({
        ok: true,
        value: { status: "active" }
      });
      req.params.id = "rule1";
      const controller = makeGetGameStatusController({ getGameStatusLogic });
      await controller(req, res, next);
      expect(getGameStatusLogic).toHaveBeenCalledWith("rule1");
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({ status: "active" });
    });
  
    it("getGameStatusController - error", async () => {
      const getGameStatusLogic = jest.fn().mockResolvedValue({
        ok: false,
        status: 404,
        message: "Not found"
      });
      req.params.id = "rule1";
      const controller = makeGetGameStatusController({ getGameStatusLogic });
      await controller(req, res, next);
      expect(next).toHaveBeenCalledWith({ status: 404, message: "Not found" });
    });
  
    // GET CURRENT PLAYER
    it("getCurrentPlayerController - éxito", async () => {
      const getCurrentPlayerLogic = jest.fn().mockResolvedValue({
        ok: true,
        value: { player: "player1" }
      });
      req.params.id = "rule1";
      const controller = makeGetCurrentPlayerController({ getCurrentPlayerLogic });
      await controller(req, res, next);
      expect(getCurrentPlayerLogic).toHaveBeenCalledWith("rule1");
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({ player: "player1" });
    });
  
    it("getCurrentPlayerController - error", async () => {
      const getCurrentPlayerLogic = jest.fn().mockResolvedValue({
        ok: false,
        status: 500,
        message: "Server error"
      });
      req.params.id = "rule1";
      const controller = makeGetCurrentPlayerController({ getCurrentPlayerLogic });
      await controller(req, res, next);
      expect(next).toHaveBeenCalledWith({ status: 500, message: "Server error" });
    });
  });
  