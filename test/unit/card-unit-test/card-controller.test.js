import {
    makeCreateCardController,
    makeGetCardByIdController,
    makeUpdateCardController,
    makeDeleteCardController
  } from "../../../src/presentation/controllers/card-controller.js";

  import { jest } from "@jest/globals";
  
  describe("Card Controllers", () => {
    let req, res, next;
  
    beforeEach(() => {
      req = { body: {}, params: {} };
      res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
        send: jest.fn()
      };
      next = jest.fn();
    });
  
    describe("createCardController", () => {
      it("debe responder 201 y devolver el valor cuando ok = true", async () => {
        const createCardLogic = jest.fn().mockResolvedValue({
          ok: true,
          value: { id: 1, name: "Card 1" }
        });
  
        req.body = { name: "Card 1" };
        const controller = makeCreateCardController({ createCardLogic });
        await controller(req, res, next);
  
        expect(createCardLogic).toHaveBeenCalledWith({ name: "Card 1" });
        expect(res.status).toHaveBeenCalledWith(201);
        expect(res.json).toHaveBeenCalledWith({ id: 1, name: "Card 1" });
      });
  
      it("debe llamar a next con error cuando ok = false", async () => {
        const createCardLogic = jest.fn().mockResolvedValue({
          ok: false,
          status: 400,
          message: "Invalid card"
        });
  
        const controller = makeCreateCardController({ createCardLogic });
        await controller(req, res, next);
  
        expect(next).toHaveBeenCalledWith({
          status: 400,
          message: "Invalid card"
        });
      });
    });
  
    describe("getCardByIdController", () => {
      it("debe responder 200 y devolver el valor cuando ok = true", async () => {
        const getCardByIdLogic = jest.fn().mockResolvedValue({
          ok: true,
          value: { id: 1, name: "Card 1" }
        });
  
        req.params.id = "1";
        const controller = makeGetCardByIdController({ getCardByIdLogic });
        await controller(req, res, next);
  
        expect(getCardByIdLogic).toHaveBeenCalledWith("1");
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith({ id: 1, name: "Card 1" });
      });
  
      it("debe llamar a next con error cuando ok = false", async () => {
        const getCardByIdLogic = jest.fn().mockResolvedValue({
          ok: false,
          status: 404,
          message: "Not found"
        });
  
        const controller = makeGetCardByIdController({ getCardByIdLogic });
        await controller(req, res, next);
  
        expect(next).toHaveBeenCalledWith({
          status: 404,
          message: "Not found"
        });
      });
    });
  
    describe("updateCardController", () => {
      it("debe responder 200 y devolver el valor cuando ok = true", async () => {
        const updateCardLogic = jest.fn().mockResolvedValue({
          ok: true,
          value: { id: 1, name: "Card Updated" }
        });
  
        req.params.id = "1";
        req.body = { name: "Card Updated" };
        const controller = makeUpdateCardController({ updateCardLogic });
        await controller(req, res, next);
  
        expect(updateCardLogic).toHaveBeenCalledWith("1", { name: "Card Updated" });
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith({ id: 1, name: "Card Updated" });
      });
  
      it("debe llamar a next con error cuando ok = false", async () => {
        const updateCardLogic = jest.fn().mockResolvedValue({
          ok: false,
          status: 400,
          message: "Invalid update"
        });
  
        const controller = makeUpdateCardController({ updateCardLogic });
        await controller(req, res, next);
  
        expect(next).toHaveBeenCalledWith({
          status: 400,
          message: "Invalid update"
        });
      });
    });
  
    describe("deleteCardController", () => {
      it("debe responder 204 cuando ok = true", async () => {
        const deleteCardLogic = jest.fn().mockResolvedValue({
          ok: true
        });
  
        req.params.id = "1";
        const controller = makeDeleteCardController({ deleteCardLogic });
        await controller(req, res, next);
  
        expect(deleteCardLogic).toHaveBeenCalledWith("1");
        expect(res.status).toHaveBeenCalledWith(204);
        expect(res.send).toHaveBeenCalled();
      });
  
      it("debe llamar a next con error cuando ok = false", async () => {
        const deleteCardLogic = jest.fn().mockResolvedValue({
          ok: false,
          status: 404,
          message: "Card not found"
        });
  
        const controller = makeDeleteCardController({ deleteCardLogic });
        await controller(req, res, next);
  
        expect(next).toHaveBeenCalledWith({
          status: 404,
          message: "Card not found"
        });
      });
    });
  });
  