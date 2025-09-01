import {
    makeGetRequestsStatsController,
    makeGetResponseTimesController,
    makeGetStatusCodesStatsController,
    makeGetPopularEndpointsController
  } from "../../../src/presentation/controllers/request-tracking-controller.js";
  import { jest } from "@jest/globals";
  import { Either } from "../../../src/domain/utils/monad-logic.js";
  
  describe("Analytics Controllers", () => {
  
    const createControllerTests = (makeController, logicName) => {
      let mockLogic, req, res, next, controller;
  
      beforeEach(() => {
        mockLogic = jest.fn();
        req = {};
        res = { status: jest.fn().mockReturnThis(), json: jest.fn() };
        next = jest.fn();
        controller = makeController({ [logicName]: mockLogic });
      });
  
      test("retorna 200 con resultado Right", async () => {
        const value = { data: "ok" };
        mockLogic.mockResolvedValue(Either.Right(value));
        await controller(req, res, next);
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith(value);
        expect(next).not.toHaveBeenCalled();
      });
  
      test("llama a next con error si es Left", async () => {
        const error = { status: 500, message: "Error", value: null };
        mockLogic.mockResolvedValue(Either.Left(error));
        await controller(req, res, next);
        expect(next).toHaveBeenCalledWith(error);
        expect(res.status).not.toHaveBeenCalled();
        expect(res.json).not.toHaveBeenCalled();
      });
  
      test("llama al logic function una vez", async () => {
        mockLogic.mockResolvedValue(Either.Right({}));
        await controller(req, res, next);
        expect(mockLogic).toHaveBeenCalledTimes(1);
      });
  
      test("maneja resultado inesperado (Right undefined)", async () => {
        mockLogic.mockResolvedValue(Either.Right(undefined));
        await controller(req, res, next);
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith(undefined);
        expect(next).not.toHaveBeenCalled();
      });
    };
  
    describe("getRequestsStatsController", () => {
      createControllerTests(makeGetRequestsStatsController, "getRequestsStatsLogic");
    });
  
    describe("getResponseTimesController", () => {
      createControllerTests(makeGetResponseTimesController, "getResponseTimesLogic");
    });
  
    describe("getStatusCodesStatsController", () => {
      createControllerTests(makeGetStatusCodesStatsController, "getStatusCodesStatsLogic");
    });
  
    describe("getPopularEndpointsController", () => {
      createControllerTests(makeGetPopularEndpointsController, "getPopularEndpointsLogic");
    });
  
  });
  