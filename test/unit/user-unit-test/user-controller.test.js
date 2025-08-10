// test/unit/user-controller.test.js
import {
    makeCreateUserController,
    makeLoginUserController,
    makeLogoutController,
    makeGetUserProfileController
  } from "../../../src/presentation/controllers/user-controller.js";
import { jest } from "@jest/globals";
  
  describe("User Controllers", () => {
    let req, res, next;
  
    beforeEach(() => {
      req = { body: {}, params: {}, headers: {}, user: {} };
      res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn().mockReturnThis()
      };
      next = jest.fn();
    });
  
    describe("createUserController", () => {
      it("should create user successfully", async () => {
        const createUserLogic = jest.fn().mockResolvedValue({ isLeft: false });
        const controller = makeCreateUserController({ createUserLogic });
  
        req.body = { username: "test", password: "1234" };
        await controller(req, res, next);
  
        expect(createUserLogic).toHaveBeenCalledWith({ username: "test", password: "1234" });
        expect(res.status).toHaveBeenCalledWith(201);
        expect(res.json).toHaveBeenCalledWith("User Registered Successfully");
      });
  
      it("should call next with error if creation fails", async () => {
        const errorObj = { status: 400, message: "Invalid data", value: null };
        const createUserLogic = jest.fn().mockResolvedValue({ isLeft: true, value: errorObj });
        const controller = makeCreateUserController({ createUserLogic });
  
        req.body = { username: "test" };
        await controller(req, res, next);
  
        expect(next).toHaveBeenCalledWith({
          status: 400,
          message: "Invalid data",
          value: null
        });
      });
    });
  
    describe("loginUserController", () => {
      it("should login user successfully", async () => {
        const loginUserLogic = jest.fn().mockResolvedValue({ ok: true, access_token: "abc123" });
        const controller = makeLoginUserController({ loginUserLogic });
  
        req.body = { username: "test", password: "1234" };
        await controller(req, res, next);
  
        expect(loginUserLogic).toHaveBeenCalledWith({ username: "test", password: "1234" });
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith("abc123");
      });
  
      it("should call next with error if login fails", async () => {
        const error = { ok: false, status: 401, message: "Unauthorized" };
        const loginUserLogic = jest.fn().mockResolvedValue(error);
        const controller = makeLoginUserController({ loginUserLogic });
  
        req.body = { username: "test", password: "wrong" };
        await controller(req, res, next);
  
        expect(next).toHaveBeenCalledWith({ status: 401, message: "Unauthorized" });
      });
    });
  
    describe("logoutController", () => {
      it("should logout successfully", async () => {
        const logoutUserLogic = jest.fn().mockResolvedValue({ ok: true });
        const controller = makeLogoutController({ logoutUserLogic });
  
        req.headers.authorization = "Bearer abc123";
        await controller(req, res, next);
  
        expect(logoutUserLogic).toHaveBeenCalledWith("abc123");
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith({ message: "Logout successful" });
      });
  
      it("should call next with error if logout fails", async () => {
        const error = { ok: false, status: 400, message: "Invalid token" };
        const logoutUserLogic = jest.fn().mockResolvedValue(error);
        const controller = makeLogoutController({ logoutUserLogic });
  
        req.headers.authorization = "Bearer invalid";
        await controller(req, res, next);
  
        expect(next).toHaveBeenCalledWith({ status: 400, message: "Invalid token" });
      });
    });
  
    describe("getUserProfileController", () => {
      it("should return user profile successfully", async () => {
        const getUserByIdLogic = jest.fn().mockResolvedValue({ ok: true, value: { idUser: 1, name: "John" } });
        const controller = makeGetUserProfileController({ getUserByIdLogic });
  
        req.user.idUser = 1;
        await controller(req, res, next);
  
        expect(getUserByIdLogic).toHaveBeenCalledWith(1);
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith({ idUser: 1, name: "John" });
      });
  
      it("should call next with error if profile retrieval fails", async () => {
        const error = { ok: false, status: 404, message: "User not found" };
        const getUserByIdLogic = jest.fn().mockResolvedValue(error);
        const controller = makeGetUserProfileController({ getUserByIdLogic });
  
        req.user.idUser = 1;
        await controller(req, res, next);
  
        expect(next).toHaveBeenCalledWith({ status: 404, message: "User not found" });
      });
    });
  });
  