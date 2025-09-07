import request from "supertest";
import app from "../../../src/server.js";
import { sequelize } from "../../../src/infrastructure/database/sequelize.js";
import gameManagerModel from "../../../src/infrastructure/models/game-Manager-model.js";

describe("E2E - GameManager GET by Id", () => {
  let createdGameManager;

  beforeAll(async () => {
    await sequelize.sync({ force: true });

    createdGameManager = await gameManagerModel.create({
      title: "Test Game Manager",
      status: "active",
      maxPlayers: 4,
    });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  describe("GET /api/games/:id", () => {
    it("should return a game manager successfully by id", async () => {
      const res = await request(app).get(`/api/games/${createdGameManager.idGameManager}`);

      expect(res.statusCode).toBe(200);
      expect(res.body).toHaveProperty("idGameManager", createdGameManager.idGameManager);
      expect(res.body).toHaveProperty("title", "Test Game Manager");
      expect(res.body).toHaveProperty("status", "active");
      expect(res.body).toHaveProperty("maxPlayers", 4);
    });

    it("should return 404 if the game manager does not exist", async () => {
      const res = await request(app).get("/api/games/9999");

      expect(res.statusCode).toBe(404);
      expect(res.body).toHaveProperty("error", "Game Manager not found");
    });

    it("should return 400 if no id is provided", async () => {
      const res = await request(app).get("/api/games/");

      expect([400, 404]).toContain(res.statusCode);
    });
  });
});