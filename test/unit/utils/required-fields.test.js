import {
    CARD_REQUIRED_FIELDS,
    GAME_REQUIRED_FIELDS,
    GAME_MANAGER_REQUIRED_FIELDS,
    GAME_RULE_REQUIRED_FIELDS,
    PLAYER_GAME_MANAGER_REQUIRED_FIELDS,
    PLAYER_REQUIRED_FIELDS,
    SCORE_REQUIRED_FIELDS,
    REGISTER_USER_REQUIRED_FIELDS,
    LOGIN_USER_REQUIRED_FIELDS,
    USER_CARD_REQUIRED_FIELDS,
    USER_CARD_PLAYED_REQUIRED_FIELDS,
    SPECIAL_VALUE_CARDS_FIELDS,
    CHALLENGE_ANOTHER_PLAYER,
    PLAY_DRAW_CARD_REQUIRED_FIELDS,
    VERIFY_GAME_OVER_REQUIRED_FIELDS,
  } from "../../../src/domain/utils/constants/required-fields.js";
import { jest } from "@jest/globals";
  
  describe("Required Fields Constants", () => {
    test("CARD_REQUIRED_FIELDS should have expected values", () => {
      expect(CARD_REQUIRED_FIELDS).toEqual(["color", "value", "idGameManager", "amount"]);
    });
  
    test("GAME_REQUIRED_FIELDS should have expected values", () => {
      expect(GAME_REQUIRED_FIELDS).toEqual(["name", "gender", "platform"]);
    });
  
    test("GAME_MANAGER_REQUIRED_FIELDS should have expected values", () => {
      expect(GAME_MANAGER_REQUIRED_FIELDS).toEqual(["title", "status", "maxPlayers"]);
    });
  
    test("GAME_RULE_REQUIRED_FIELDS should have expected values", () => {
      expect(GAME_RULE_REQUIRED_FIELDS).toEqual(["idGameManager", "rules", "idUser"]);
    });
  
    test("PLAYER_GAME_MANAGER_REQUIRED_FIELDS should have expected values", () => {
      expect(PLAYER_GAME_MANAGER_REQUIRED_FIELDS).toEqual(["idUser", "idGameRule"]);
    });
  
    test("PLAYER_REQUIRED_FIELDS should have expected values", () => {
      expect(PLAYER_REQUIRED_FIELDS).toEqual(["name", "age", "email"]);
    });
  
    test("SCORE_REQUIRED_FIELDS should have expected values", () => {
      expect(SCORE_REQUIRED_FIELDS).toEqual(["score", "idUser", "idGameRule"]);
    });
  
    test("REGISTER_USER_REQUIRED_FIELDS should have expected values", () => {
      expect(REGISTER_USER_REQUIRED_FIELDS).toEqual(["userName", "password", "email"]);
    });
  
    test("LOGIN_USER_REQUIRED_FIELDS should have expected values", () => {
      expect(LOGIN_USER_REQUIRED_FIELDS).toEqual(["userName", "password"]);
    });
  
    test("USER_CARD_REQUIRED_FIELDS should have expected values", () => {
      expect(USER_CARD_REQUIRED_FIELDS).toEqual(["players", "cardsPerPlayer"]);
    });
  
    test("USER_CARD_PLAYED_REQUIRED_FIELDS should have expected values", () => {
      expect(USER_CARD_PLAYED_REQUIRED_FIELDS).toEqual(["player", "cardPlayed", "idGameRule"]);
    });
  
    test("SPECIAL_VALUE_CARDS_FIELDS should have expected values", () => {
      expect(SPECIAL_VALUE_CARDS_FIELDS).toEqual(["Wild Draw Four", "Wild"]);
    });
  
    test("CHALLENGE_ANOTHER_PLAYER should have expected values", () => {
      expect(CHALLENGE_ANOTHER_PLAYER).toEqual(["challenger", "challengedPlayer", "idGameRule"]);
    });
  
    test("PLAY_DRAW_CARD_REQUIRED_FIELDS should have expected values", () => {
      expect(PLAY_DRAW_CARD_REQUIRED_FIELDS).toEqual(["player", "action", "idGameRule"]);
    });
  
    test("VERIFY_GAME_OVER_REQUIRED_FIELDS should have expected values", () => {
      expect(VERIFY_GAME_OVER_REQUIRED_FIELDS).toEqual(["player", "idGameRule"]);
    });
  });
  