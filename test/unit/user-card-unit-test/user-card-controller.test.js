import { jest } from "@jest/globals";
import { Either } from "../../../src/domain/utils/monad-logic.js";
import * as controllers from "../../../src/presentation/controllers/user-card-controller.js"; // ajusta la ruta

describe("User Card Controllers", () => {

  const createControllerTests = (makeController, logicName, successStatus = 200) => {
    let mockLogic, req, res, next, controller;

    beforeEach(() => {
      mockLogic = jest.fn();
      req = { body: { some: "data" } };
      res = { status: jest.fn().mockReturnThis(), json: jest.fn() };
      next = jest.fn();
      controller = makeController({ [logicName]: mockLogic });
    });

    test(`retorna ${successStatus} con resultado Right`, async () => {
      const value = { data: "ok" };
      mockLogic.mockResolvedValue(Either.Right(value));
      await controller(req, res, next);
      expect(res.status).toHaveBeenCalledWith(successStatus);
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
      expect(res.status).toHaveBeenCalledWith(successStatus);
      expect(res.json).toHaveBeenCalledWith(undefined);
      expect(next).not.toHaveBeenCalled();
    });
  };

  describe("makeCreateUserCardController", () => {
    createControllerTests(controllers.makeCreateUserCardController, "createUserCardLogic", 201);
  });

  describe("makePlayACardController", () => {
    createControllerTests(controllers.makePlayACardController, "playACardLogic");
  });

  describe("makeDrawACardFromDeckController", () => {
    createControllerTests(controllers.makeDrawACardFromDeckController, "drawACardFromDeckLogic");
  });

  describe("makeSayUNOController", () => {
    createControllerTests(controllers.makeSayUNOController, "sayUNOLogic");
  });

  describe("makeChallengeAnotherPlayerController", () => {
    createControllerTests(controllers.makeChallengeAnotherPlayerController, "challengeAnotherPlayerLogic");
  });

  describe("makePlayOrDrawACardController", () => {
    createControllerTests(controllers.makePlayOrDrawACardController, "playOrDrawACardLogic");
  });

  describe("makeVerifyGameOverController", () => {
    createControllerTests(controllers.makeVerifyGameOverController, "verifyGameOverLogic");
  });

  describe("makeGetGameStatusController", () => {
    createControllerTests(controllers.makeGetGameStatusController, "getGameStatusLogic");
  });

  describe("makeViewOwnCardsController", () => {
    createControllerTests(controllers.makeViewOwnCardsController, "viewOwnCardsLogic");
  });

  describe("makeViewGameHistoryController", () => {
    createControllerTests(controllers.makeViewGameHistoryController, "viewGameHistoryLogic");
  });

  describe("makeViewScoresController", () => {
    createControllerTests(controllers.makeViewScoresController, "viewScoresLogic");
  });

  describe("makeMultiplayerController", () => {
    createControllerTests(controllers.makeMultiplayerController, "multiplayerLogic");
  });

  describe("makeNextTurnController", () => {
    createControllerTests(controllers.makeNextTurnController, "nextTurnLogic");
  });

  describe("makePlaySkipCardController", () => {
    createControllerTests(controllers.makePlaySkipCardController, "playSkipCardLogic");
  });

  describe("makePlayReverseCardController", () => {
    createControllerTests(controllers.makePlayReverseCardController, "playReverseCardLogic");
  });

  describe("makeDrawCardController", () => {
    createControllerTests(controllers.makeDrawCardController, "drawCardLogic");
  });

});
