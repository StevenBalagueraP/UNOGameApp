import { APICache } from "../../../src/infrastructure/cache/APICache.js";
import { jest } from "@jest/globals";

describe("APICache", () => {
  let cache;

  beforeEach(() => {
    cache = new APICache();
    jest.useFakeTimers(); // para controlar setTimeout
    jest.spyOn(global, "setTimeout");
  });

  afterEach(() => {
    jest.clearAllTimers();
    jest.restoreAllMocks();
  });

  test("setResult guarda resultado con estado FRESH", () => {
    cache.setResult("users", "data123", 5000, 3000);
    const result = cache.getResult("users");
    expect(result.data).toBe("data123");
    expect(result.state).toBe(cache.states.FRESH);
  });

  test("getResult devuelve null y estado EXPIRED si expiró", () => {
    jest.spyOn(Date, "now").mockReturnValue(1000);
    cache.setResult("users", "data123", 1000, 500);

    Date.now.mockReturnValue(2500);
    const result = cache.getResult("users");

    expect(result).toBeNull();
    expect(cache.getEndpointStates()["users"]).toBe(cache.states.EXPIRED);

    Date.now.mockRestore();
  });

  test("getResult marca REFRESHING y programa refresh si pasó refreshThreshold", () => {
    jest.spyOn(Date, "now").mockReturnValue(1000);
    cache.setResult("users", "data123", 5000, 2000);

    Date.now.mockReturnValue(3500);
    const result = cache.getResult("users");

    // Cambiado a REFRESHING según implementación actual
    expect(result.state).toBe(cache.states.REFRESHING);
    expect(setTimeout).toHaveBeenCalled();
    Date.now.mockRestore();
  });

  test("forceRefresh cambia estado a REFRESHING", () => {
    cache.setResult("users", "data123", 5000, 2000);
    cache.forceRefresh("users");
    expect(cache.getEndpointStates()["users"]).toBe(cache.states.REFRESHING);
  });

  test("_initiateRefresh refresca data y la vuelve FRESH tras timeout", () => {
    jest.spyOn(Date, "now").mockReturnValue(1000);
    cache.setResult("users", "data123", 2000, 1500);

    cache._initiateRefresh("users");
    expect(cache.getEndpointStates()["users"]).toBe(cache.states.REFRESHING);

    jest.runAllTimers();

    const states = cache.getEndpointStates();
    expect(states["users"]).toBe(cache.states.FRESH);

    const result = cache.getResult("users");
    expect(result.data).toMatch(/^refreshed_/);

    Date.now.mockRestore();
  });

  test("getResult devuelve null si endpoint no existe", () => {
    expect(cache.getResult("nonexistent")).toBeNull();
  });
});
