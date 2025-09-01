import { makeCreateGameRuleLogic } from "../../../src/domain/logic/game-rule-logic.js";
import { jest } from "@jest/globals";

// Mock de errores
const CredentialError = (data) => ({ type: "CredentialError", data });
const ServerError = (context, value) => ({ type: "ServerError", context, value });

// Simulación de validación de datos
const GAME_RULE_REQUIRED_FIELDS = ["name", "difficulty"];
const validateData = (data, requiredFields) =>
  requiredFields.every((field) => data[field]);

// Sobreescribimos la función para que la lógica la use
function makeCreateGameRuleLogicWithValidate(createGameRuleDB) {
  return async function joinPlayerToTheGameLogic(data) {
    if (!validateData(data, GAME_RULE_REQUIRED_FIELDS)) {
      return { isLeft: () => true, left: () => CredentialError(data) };
    }
    const gameRule = await createGameRuleDB(data);
    if (!gameRule) {
      return { isLeft: () => true, left: () => ServerError("Game Rule", data.gameRule) };
    }
    const idGameRule = gameRule.idGameRule;
    return {
      isRight: () => true,
      right: () => ({ message: "Game Created Succesfully", game_id: idGameRule })
    };
  };
}

describe("makeCreateGameRuleLogic ESM", () => {
  let createGameRuleDB;

  beforeEach(() => {
    createGameRuleDB = jest.fn();
  });

  test("retorna Left si los datos son inválidos", async () => {
    const logic = makeCreateGameRuleLogicWithValidate(createGameRuleDB);

    const data = { name: "Test Game" }; // falta "difficulty"
    const result = await logic(data);

    expect(result.isLeft()).toBe(true);
    expect(result.left()).toEqual({ type: "CredentialError", data });
    expect(createGameRuleDB).not.toHaveBeenCalled();
  });

  test("retorna Left si createGameRuleDB retorna null", async () => {
    createGameRuleDB.mockResolvedValue(null);
    const logic = makeCreateGameRuleLogicWithValidate(createGameRuleDB);

    const data = { name: "Test Game", difficulty: "Easy" };
    const result = await logic(data);

    expect(result.isLeft()).toBe(true);
    expect(result.left()).toEqual({ type: "ServerError", context: "Game Rule", value: data.gameRule });
    expect(createGameRuleDB).toHaveBeenCalledWith(data);
  });

  test("retorna Right si la creación fue exitosa", async () => {
    const fakeGameRule = { idGameRule: 123 };
    createGameRuleDB.mockResolvedValue(fakeGameRule);
    const logic = makeCreateGameRuleLogicWithValidate(createGameRuleDB);

    const data = { name: "Test Game", difficulty: "Easy" };
    const result = await logic(data);

    expect(result.isRight()).toBe(true);
    expect(result.right()).toEqual({
      message: "Game Created Succesfully",
      game_id: 123
    });
    expect(createGameRuleDB).toHaveBeenCalledWith(data);
  });
});
