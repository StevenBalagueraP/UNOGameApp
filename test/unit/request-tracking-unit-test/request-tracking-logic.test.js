import {
    makeGetRequestsStatsLogic,
    makeGetResponseTimesLogic,
    makeGetStatusCodesStatsLogic,
    makeGetPopularEndpointsLogic
  } from "../../../src/domain/logic/request-tracking-logic.js";
  import { jest } from "@jest/globals";
  
  describe("Request Tracking Logic", () => {
    let getAllRequestLogsDB;
  
    beforeEach(() => {
      getAllRequestLogsDB = jest.fn();
    });
  
    describe("getRequestsStatsLogic", () => {
      test("retorna Left si no hay logs", async () => {
        getAllRequestLogsDB.mockResolvedValue([]);
        const logic = makeGetRequestsStatsLogic({ getAllRequestLogsDB });
        const result = await logic();
        expect(result.isLeft).toBe(true);
      });
  
      test("retorna Right con breakdown si hay logs", async () => {
        const logs = [
          { endpointAccess: "/api/users", requestMethod: "GET" },
          { endpointAccess: "/api/users", requestMethod: "GET" },
          { endpointAccess: "/api/users", requestMethod: "POST" }
        ];
        getAllRequestLogsDB.mockResolvedValue(logs);
        const logic = makeGetRequestsStatsLogic({ getAllRequestLogsDB });
        const result = await logic();
        expect(result.isRight).toBe(true);
        expect(result.value.breakdown["/api/users"].GET).toBe(2);
        expect(result.value.breakdown["/api/users"].POST).toBe(1);
        expect(result.value.total_requests).toBe(3);
      });
    });
  
    describe("getResponseTimesLogic", () => {
      test("retorna Left si no hay logs", async () => {
        getAllRequestLogsDB.mockResolvedValue([]);
        const logic = makeGetResponseTimesLogic({ getAllRequestLogsDB });
        const result = await logic();
        expect(result.isLeft).toBe(true);
      });
  
      test("retorna Right con avg, min, max por endpoint", async () => {
        const logs = [
          { endpointAccess: "/api/users", responseTimeMs: 100 },
          { endpointAccess: "/api/users", responseTimeMs: 200 },
          { endpointAccess: "/api/orders", responseTimeMs: 50 }
        ];
        getAllRequestLogsDB.mockResolvedValue(logs);
        const logic = makeGetResponseTimesLogic({ getAllRequestLogsDB });
        const result = await logic();
        expect(result.isRight).toBe(true);
        expect(result.value["/api/users"].avg).toBe(150);
        expect(result.value["/api/users"].min).toBe(100);
        expect(result.value["/api/users"].max).toBe(200);
        expect(result.value["/api/orders"].avg).toBe(50);
      });
    });
  
    describe("getStatusCodesStatsLogic", () => {
      test("retorna Left si no hay logs", async () => {
        getAllRequestLogsDB.mockResolvedValue([]);
        const logic = makeGetStatusCodesStatsLogic({ getAllRequestLogsDB });
        const result = await logic();
        expect(result.isLeft).toBe(true);
      });
  
      test("retorna Right con conteo de status codes", async () => {
        const logs = [
          { statusCode: 200 },
          { statusCode: 200 },
          { statusCode: 404 }
        ];
        getAllRequestLogsDB.mockResolvedValue(logs);
        const logic = makeGetStatusCodesStatsLogic({ getAllRequestLogsDB });
        const result = await logic();
        expect(result.isRight).toBe(true);
        expect(result.value[200]).toBe(2);
        expect(result.value[404]).toBe(1);
      });
    });
  
    describe("getPopularEndpointsLogic", () => {
      test("retorna Left si no hay logs", async () => {
        getAllRequestLogsDB.mockResolvedValue([]);
        const logic = makeGetPopularEndpointsLogic({ getAllRequestLogsDB });
        const result = await logic();
        expect(result.isLeft).toBe(true);
      });
  
      test("retorna Right con endpoint más popular", async () => {
        const logs = [
          { endpointAccess: "/api/users" },
          { endpointAccess: "/api/users" },
          { endpointAccess: "/api/orders" }
        ];
        getAllRequestLogsDB.mockResolvedValue(logs);
        const logic = makeGetPopularEndpointsLogic({ getAllRequestLogsDB });
        const result = await logic();
        expect(result.isRight).toBe(true);
        expect(result.value.most_popular).toBe("/api/users");
        expect(result.value.request_count).toBe(2);
      });
    });
  
    describe("manejo de errores internos", () => {
      test("retorna Left si getAllRequestLogsDB lanza error", async () => {
        getAllRequestLogsDB.mockRejectedValue(new Error("DB failure"));
        const logic = makeGetRequestsStatsLogic({ getAllRequestLogsDB });
        const result = await logic();
        expect(result.isLeft).toBe(true);
        // ajustamos al mensaje que retorna ServerError
        expect(result.value.message).toBe("Error creating RequestLogs");
        expect(result.value.value).toBe("DB failure");
      });
    });
  });
  