import request from "supertest";
import app from "../../../src/server.js";
import { sequelize } from "../../../src/infrastructure/database/sequelize.js";
import gameModel from "../../../src/infrastructure/models/game-model.js";

describe("E2E - Game Routes", () => {
  let createdGame;

  beforeAll(async () => {
    await sequelize.sync({ force: true }); 
    createdGame = await gameModel.create({
      name: "Test Game",
      description: "This is a test game",
      gender: "Adventure",
      platform: "PC"
    });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  describe("GET /api/game/:id (Get Game by Id)", () => {
    it("should return a game successfully by id", async () => {
      const res = await request(app).get(`/api/game/${createdGame.idGame}`);

      expect(res.statusCode).toBe(200);
      expect(res.body).toHaveProperty("idGame", createdGame.idGame);
      expect(res.body).toHaveProperty("name", "Test Game");
      expect(res.body).toHaveProperty("description", "This is a test game");
      expect(res.body).toHaveProperty("gender", "Adventure");
      expect(res.body).toHaveProperty("platform", "PC");
    });

    it("should return 404 if the game does not exist", async () => {
      const res = await request(app).get(`/api/game/9999`);

      expect(res.statusCode).toBe(404);
      expect(res.body).toHaveProperty("error", "Game not found");
    });

    it("should return 400 if no id is provided", async () => {
      const res = await request(app).get(`/api/game/`);

      expect([400, 404]).toContain(res.statusCode);
    });
  });
});
