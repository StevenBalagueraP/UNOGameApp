import {
    makeCreateScoreController,
    makeGetScoreByIdController,
    makeUpdateScoreByIdController,
    makeDeleteScoreByIdController,
    makeGetScoresByIdGameRuleController
  } from "../../../src/presentation/controllers/score-controller.js";
import { jest } from "@jest/globals";
  
  describe("Score Controllers", () => {
    let req, res, next;
  
    beforeEach(() => {
      req = { body: {}, params: {} };
      res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn().mockReturnThis(),
        send: jest.fn().mockReturnThis()
      };
      next = jest.fn();
    });
  
    describe("createScoreController", () => {
      it("should create score successfully", async () => {
        const createScoreLogic = jest.fn().mockResolvedValue({ ok: true, value: { id: 1, points: 100 } });
        const controller = makeCreateScoreController({ createScoreLogic });
  
        req.body = { points: 100 };
        await controller(req, res, next);
  
        expect(createScoreLogic).toHaveBeenCalledWith({ points: 100 });
        expect(res.status).toHaveBeenCalledWith(201);
        expect(res.json).toHaveBeenCalledWith({ id: 1, points: 100 });
      });
  
      it("should call next with error if creation fails", async () => {
        const error = { ok: false, status: 400, message: "Invalid data" };
        const createScoreLogic = jest.fn().mockResolvedValue(error);
        const controller = makeCreateScoreController({ createScoreLogic });
  
        req.body = { points: 100 };
        await controller(req, res, next);
  
        expect(next).toHaveBeenCalledWith({ status: 400, message: "Invalid data" });
      });
    });
  
    describe("getScoreByIdController", () => {
      it("should get score successfully", async () => {
        const getScoreByIdLogic = jest.fn().mockResolvedValue({ ok: true, value: { id: 1, points: 100 } });
        const controller = makeGetScoreByIdController({ getScoreByIdLogic });
  
        req.params.id = "1";
        await controller(req, res, next);
  
        expect(getScoreByIdLogic).toHaveBeenCalledWith("1");
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith({ id: 1, points: 100 });
      });
  
      it("should call next with error if retrieval fails", async () => {
        const error = { ok: false, status: 404, message: "Not found" };
        const getScoreByIdLogic = jest.fn().mockResolvedValue(error);
        const controller = makeGetScoreByIdController({ getScoreByIdLogic });
  
        req.params.id = "1";
        await controller(req, res, next);
  
        expect(next).toHaveBeenCalledWith({ status: 404, message: "Not found" });
      });
    });
  
    describe("updateScoreByIdController", () => {
      it("should update score successfully", async () => {
        const updateScoreByIdLogic = jest.fn().mockResolvedValue({ ok: true, value: { id: 1, points: 150 } });
        const controller = makeUpdateScoreByIdController({ updateScoreByIdLogic });
  
        req.params.id = "1";
        req.body = { points: 150 };
        await controller(req, res, next);
  
        expect(updateScoreByIdLogic).toHaveBeenCalledWith("1", { points: 150 });
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith({ id: 1, points: 150 });
      });
  
      it("should call next with error if update fails", async () => {
        const error = { ok: false, status: 400, message: "Invalid update" };
        const updateScoreByIdLogic = jest.fn().mockResolvedValue(error);
        const controller = makeUpdateScoreByIdController({ updateScoreByIdLogic });
  
        req.params.id = "1";
        req.body = { points: 150 };
        await controller(req, res, next);
  
        expect(next).toHaveBeenCalledWith({ status: 400, message: "Invalid update" });
      });
    });
  
    describe("deleteScoreByIdController", () => {
      it("should delete score successfully", async () => {
        const deleteScoreByIdLogic = jest.fn().mockResolvedValue({ ok: true });
        const controller = makeDeleteScoreByIdController({ deleteScoreByIdLogic });
  
        req.params.id = "1";
        await controller(req, res, next);
  
        expect(deleteScoreByIdLogic).toHaveBeenCalledWith("1");
        expect(res.status).toHaveBeenCalledWith(204);
        expect(res.send).toHaveBeenCalled();
      });
  
      it("should call next with error if deletion fails", async () => {
        const error = { ok: false, status: 404, message: "Not found" };
        const deleteScoreByIdLogic = jest.fn().mockResolvedValue(error);
        const controller = makeDeleteScoreByIdController({ deleteScoreByIdLogic });
  
        req.params.id = "1";
        await controller(req, res, next);
  
        expect(next).toHaveBeenCalledWith({ status: 404, message: "Not found" });
      });
    });
  
    describe("getScoresByIdGameRuleController", () => {
      it("should get scores by game rule successfully", async () => {
        const getScoresByIdGameRuleLogic = jest.fn().mockResolvedValue({ ok: true, data: [{ id: 1, points: 100 }] });
        const controller = makeGetScoresByIdGameRuleController({ getScoresByIdGameRuleLogic });
  
        req.params.id = "game1";
        await controller(req, res, next);
  
        expect(getScoresByIdGameRuleLogic).toHaveBeenCalledWith("game1");
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith([{ id: 1, points: 100 }]);
      });
  
      it("should call next with error if retrieval fails", async () => {
        const error = { ok: false, status: 404, message: "Game rule not found" };
        const getScoresByIdGameRuleLogic = jest.fn().mockResolvedValue(error);
        const controller = makeGetScoresByIdGameRuleController({ getScoresByIdGameRuleLogic });
  
        req.params.id = "game1";
        await controller(req, res, next);
  
        expect(next).toHaveBeenCalledWith({ status: 404, message: "Game rule not found" });
      });
    });
  });
  