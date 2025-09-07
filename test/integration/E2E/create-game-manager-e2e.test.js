import request from "supertest";
import app from "../../../src/server.js";
import { sequelize } from "../../../src/infrastructure/database/sequelize.js";
import gameManagerModel from "../../../src/infrastructure/models/game-Manager-model.js";

describe("E2E - GameManager Routes", () => {
  beforeAll(async () => {
    await sequelize.sync({ force: true }); 
  });

  afterAll(async () => {
    await sequelize.close();
  });

  describe("POST /api/games (Create GameManager)", () => {
    it("should create a new GameManager successfully", async () => {
      const payload = {
        title: "Test Game Manager",
        status: "active",
        maxPlayers: 4,
      };

      const res = await request(app).post("/api/games").send(payload);

      expect(res.statusCode).toBe(201);
      expect(res.body).toHaveProperty("idGameManager");
      expect(res.body).toHaveProperty("title", "Test Game Manager");
      expect(res.body).toHaveProperty("status", "active");
      expect(res.body).toHaveProperty("maxPlayers", 4);

      const gmInDB = await gameManagerModel.findByPk(res.body.idGameManager);
      expect(gmInDB).not.toBeNull();
      expect(gmInDB.title).toBe("Test Game Manager");
    });

    it("should fail if required fields are missing", async () => {
      const res = await request(app).post("/api/games").send({
        title: "Incomplete Game Manager",
      });

      expect(res.statusCode).toBe(400);
      expect(res.body).toHaveProperty("error");
      expect(res.body.error).toBe("Missing required fields");
    });

    it("should fail if maxPlayers is not a number", async () => {
      const res = await request(app).post("/api/games").send({
        title: "Invalid GM",
        status: "active",
        maxPlayers: "four", 
      });

      expect([400, 422, 500]).toContain(res.statusCode);
    });
  });
});
