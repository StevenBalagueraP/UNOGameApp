import request from "supertest";
import app from "../../../src/server.js";
import { sequelize } from "../../../src/infrastructure/database/sequelize.js";
import userModel from "../../../src/infrastructure/models/user-model.js";

describe("E2E - User Routes", () => {
  beforeAll(async () => {
    console.log("DB HOST:", sequelize.config.host);
    console.log("DB PORT:", sequelize.config.port);
    console.log("🚀 Using DB:", sequelize.config.database);
    await sequelize.sync({ alter: true });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  describe("POST /api/user (Register User)", () => {
    it("should create a new user successfully", async () => {
      const res = await request(app)
        .post("/api/user")
        .send({
          userName: "john",
          email: "john@example.com",
          password: "123456"
        });

      expect(res.statusCode).toBe(201);
      expect(res.body).toHaveProperty("message", "User Registered Successfully");

      const userInDB = await userModel.findOne({ where: { email: "john@example.com" } });
      expect(userInDB).not.toBeNull();
      expect(userInDB.userName).toBe("john");
      const users = await userModel.findAll();
      console.log("Users in DB:", users.map(u => u.toJSON()));
    });

    it("should fail if the email already exists", async () => {
      const res = await request(app)
        .post("/api/user")
        .send({
          userName: "johnny",
          email: "john@example.com", // duplicate email
          password: "abcdef"
        });

      expect(res.statusCode).toBe(409);
      expect(res.body).toHaveProperty("error");
      expect(res.body.error).toBe("User email john@example.com already exists");
    });

    it("should fail if required fields are missing", async () => {
      const res = await request(app)
        .post("/api/user")
        .send({
          email: "new@example.com" 
        });

      expect(res.statusCode).toBe(400);
      expect(res.body).toHaveProperty("error");
      expect(res.body.error).toBe("Missing required fields");
    });
  });
});
