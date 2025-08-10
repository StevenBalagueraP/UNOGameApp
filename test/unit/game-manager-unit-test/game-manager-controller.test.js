import {
    makeCreateGameManagerController,
    makeGetGameManagerByIdController,
    makeUpdateGameManagerController,
    makeDeleteGameManagerController
  } from "../../../src/presentation/controllers/game-manager-controller.js"; 
  import { jest } from '@jest/globals';
  
  describe("GameManager Controllers", () => {
    let req, res, next;
  
    beforeEach(() => {
      req = { params: {}, body: {} };
      res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
        send: jest.fn()
      };
      next = jest.fn();
    });
  
    // CREATE
    it("createGameManagerController - éxito", async () => {
      const createGameManagerLogic = jest.fn().mockResolvedValue({ ok: true, value: { id: "gm1" } });
      req.body = { name: "Manager1" };
      const controller = makeCreateGameManagerController({ createGameManagerLogic });
      await controller(req, res, next);
      expect(createGameManagerLogic).toHaveBeenCalledWith({ name: "Manager1" });
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith({ id: "gm1" });
    });
  
    it("createGameManagerController - error", async () => {
      const createGameManagerLogic = jest.fn().mockResolvedValue({ ok: false, status: 400, message: "Invalid" });
      const controller = makeCreateGameManagerController({ createGameManagerLogic });
      await controller(req, res, next);
      expect(next).toHaveBeenCalledWith({ status: 400, message: "Invalid" });
    });
  
    // GET
    it("getGameManagerByIdController - éxito", async () => {
      const getGameManagerByIdLogic = jest.fn().mockResolvedValue({ ok: true, value: { id: "gm1" } });
      req.params.id = "gm1";
      const controller = makeGetGameManagerByIdController({ getGameManagerByIdLogic });
      await controller(req, res, next);
      expect(getGameManagerByIdLogic).toHaveBeenCalledWith("gm1");
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({ id: "gm1" });
    });
  
    it("getGameManagerByIdController - error", async () => {
      const getGameManagerByIdLogic = jest.fn().mockResolvedValue({ ok: false, status: 404, message: "Not found" });
      req.params.id = "gm1";
      const controller = makeGetGameManagerByIdController({ getGameManagerByIdLogic });
      await controller(req, res, next);
      expect(next).toHaveBeenCalledWith({ status: 404, message: "Not found" });
    });
  
    // UPDATE
    it("updateGameManagerController - éxito", async () => {
      const updateGameManagerLogic = jest.fn().mockResolvedValue({ ok: true, value: { id: "gm1", name: "Updated" } });
      req.params.id = "gm1";
      req.body = { name: "Updated" };
      const controller = makeUpdateGameManagerController({ updateGameManagerLogic });
      await controller(req, res, next);
      expect(updateGameManagerLogic).toHaveBeenCalledWith("gm1", { name: "Updated" });
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({ id: "gm1", name: "Updated" });
    });
  
    it("updateGameManagerController - error", async () => {
      const updateGameManagerLogic = jest.fn().mockResolvedValue({ ok: false, status: 400, message: "Bad data" });
      req.params.id = "gm1";
      const controller = makeUpdateGameManagerController({ updateGameManagerLogic });
      await controller(req, res, next);
      expect(next).toHaveBeenCalledWith({ status: 400, message: "Bad data" });
    });
  
    // DELETE
    it("deleteGameManagerController - éxito", async () => {
      const deleteGameManagerLogic = jest.fn().mockResolvedValue({ ok: true });
      req.params.id = "gm1";
      const controller = makeDeleteGameManagerController({ deleteGameManagerLogic });
      await controller(req, res, next);
      expect(deleteGameManagerLogic).toHaveBeenCalledWith("gm1");
      expect(res.status).toHaveBeenCalledWith(204);
      expect(res.send).toHaveBeenCalled();
    });
  
    it("deleteGameManagerController - error", async () => {
      const deleteGameManagerLogic = jest.fn().mockResolvedValue({ ok: false, status: 404, message: "Not found" });
      req.params.id = "gm1";
      const controller = makeDeleteGameManagerController({ deleteGameManagerLogic });
      await controller(req, res, next);
      expect(next).toHaveBeenCalledWith({ status: 404, message: "Not found" });
    });
  });
  