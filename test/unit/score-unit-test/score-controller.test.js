import { jest } from "@jest/globals";
import {
  makeCreateScoreController,
  makeGetScoreByIdController,
  makeUpdateScoreByIdController,
  makeDeleteScoreByIdController,
  makeGetScoresByIdGameRuleController
} from "../../../src/presentation/controllers/score-controller.js";

describe("Score Controllers", () => {
  let req, res, next;

  beforeEach(() => {
    req = { body: {}, params: {} };
    res = { status: jest.fn().mockReturnThis(), json: jest.fn().mockReturnThis(), send: jest.fn() };
    next = jest.fn();
  });

  describe("createScoreController", () => {
    it("should call next with error if logic returns Left", async () => {
      const createScoreLogic = jest.fn().mockResolvedValue({ isLeft: true, value: { status: 400, message: "Error", value: {} } });
      const controller = makeCreateScoreController({ createScoreLogic });
      await controller(req, res, next);
      expect(next).toHaveBeenCalledWith(expect.objectContaining({ status: 400, message: "Error" }));
    });

    it("should return 201 with value if logic returns Right", async () => {
      const createScoreLogic = jest.fn().mockResolvedValue({ isLeft: false, isRight: true, value: { id: "score1" } });
      const controller = makeCreateScoreController({ createScoreLogic });
      await controller(req, res, next);
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith({ id: "score1" });
    });
  });

  describe("getScoreByIdController", () => {
    it("should call next with error if logic returns Left", async () => {
      const getScoreByIdLogic = jest.fn().mockResolvedValue({ isLeft: true, value: { status: 404, message: "Not found", value: {} } });
      const controller = makeGetScoreByIdController({ getScoreByIdLogic });
      req.params.id = "score1";
      await controller(req, res, next);
      expect(next).toHaveBeenCalledWith(expect.objectContaining({ status: 404, message: "Not found" }));
    });

    it("should return 200 with score if logic returns Right", async () => {
      const getScoreByIdLogic = jest.fn().mockResolvedValue({ isLeft: false, isRight: true, value: { id: "score1" } });
      const controller = makeGetScoreByIdController({ getScoreByIdLogic });
      req.params.id = "score1";
      await controller(req, res, next);
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({ id: "score1" });
    });
  });

  describe("updateScoreByIdController", () => {
    it("should call next with error if logic returns Left", async () => {
      const updateScoreByIdLogic = jest.fn().mockResolvedValue({ isLeft: true, value: { status: 400, message: "Error" } });
      const controller = makeUpdateScoreByIdController({ updateScoreByIdLogic });
      req.params.id = "score1";
      await controller(req, res, next);
      expect(next).toHaveBeenCalledWith(expect.objectContaining({ status: 400, message: "Error" }));
    });

    it("should return 200 with updated score if logic returns Right", async () => {
      const updateScoreByIdLogic = jest.fn().mockResolvedValue({ isLeft: false, isRight: true, value: { id: "score1", points: 100 } });
      const controller = makeUpdateScoreByIdController({ updateScoreByIdLogic });
      req.params.id = "score1";
      await controller(req, res, next);
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({ id: "score1", points: 100 });
    });
  });

  describe("deleteScoreByIdController", () => {
    it("should call next with error if logic returns Left", async () => {
      const deleteScoreByIdLogic = jest.fn().mockResolvedValue({ isLeft: true, value: { status: 404, message: "Not found" } });
      const controller = makeDeleteScoreByIdController({ deleteScoreByIdLogic });
      req.params.id = "score1";
      await controller(req, res, next);
      expect(next).toHaveBeenCalledWith(expect.objectContaining({ status: 404, message: "Not found" }));
    });

    it("should return 204 if logic returns Right", async () => {
      const deleteScoreByIdLogic = jest.fn().mockResolvedValue({ isLeft: false, isRight: true, value: {} });
      const controller = makeDeleteScoreByIdController({ deleteScoreByIdLogic });
      req.params.id = "score1";
      await controller(req, res, next);
      expect(res.status).toHaveBeenCalledWith(204);
      expect(res.send).toHaveBeenCalled();
    });
  });

  describe("getScoresByIdGameRuleController", () => {
    it("should call next with error if logic returns Left", async () => {
      const getScoresByIdGameRuleLogic = jest.fn().mockResolvedValue({ isLeft: true, value: { status: 404, message: "Not found" } });
      const controller = makeGetScoresByIdGameRuleController({ getScoresByIdGameRuleLogic });
      req.params.id = "game1";
      await controller(req, res, next);
      expect(next).toHaveBeenCalledWith(expect.objectContaining({ status: 404, message: "Not found" }));
    });

    it("should return 200 with scores if logic returns Right", async () => {
      const getScoresByIdGameRuleLogic = jest.fn().mockResolvedValue({ isLeft: false, isRight: true, value: [{ id: "score1", points: 100 }] });
      const controller = makeGetScoresByIdGameRuleController({ getScoresByIdGameRuleLogic });
      req.params.id = "game1";
      await controller(req, res, next);
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith([{ id: "score1", points: 100 }]);
    });
  });
});
