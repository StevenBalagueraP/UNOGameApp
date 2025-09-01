import { SessionCache } from "../../../src/infrastructure/cache/SessionCache.js"; 
import { jest } from "@jest/globals";

jest.useFakeTimers();

describe("SessionCache", () => {
  let cache;

  beforeEach(() => {
    cache = new SessionCache();
  });

  afterEach(() => {
    jest.clearAllTimers();
    jest.restoreAllMocks();
  });

  const setNow = (ms) => {
    jest.spyOn(Date, "now").mockReturnValue(ms);
  };

  test("createSession guarda una nueva sesión", () => {
    setNow(1000);
    const sessionId = cache.createSession("user1", 5000, 10000);

    expect(cache.sessions.has(sessionId)).toBe(true);
    const s = cache.sessions.get(sessionId);
    expect(s.userId).toBe("user1");
    expect(s.createdAt).toBe(1000);
    expect(s.absoluteTimeout).toBe(11000);
  });

  test("getSession devuelve null si la sesión no existe", () => {
    expect(cache.getSession("inexistente")).toBeNull();
  });

  test("getSession devuelve datos válidos y actualiza lastAccess", () => {
    setNow(1000);
    const sessionId = cache.createSession("user1", 5000, 10000);

    setNow(2000);
    const result = cache.getSession(sessionId);

    expect(result.userId).toBe("user1");
    expect(result.lastAccess).toBe(2000);
  });

  test("getSession invalida por inactividad (maxInactiveTime)", () => {
    setNow(1000);
    const sessionId = cache.createSession("user1", 1000, 10000);

    setNow(2500); // pasó maxInactiveTime
    expect(cache.getSession(sessionId)).toBeNull();
    expect(cache.sessions.has(sessionId)).toBe(false);
  });

  test("getSession invalida por absoluteTimeout", () => {
    setNow(1000);
    const sessionId = cache.createSession("user1", 5000, 2000);

    setNow(4000); // pasó absoluteTimeout
    expect(cache.getSession(sessionId)).toBeNull();
    expect(cache.sessions.has(sessionId)).toBe(false);
  });

  test("touchSession actualiza lastAccess si la sesión es válida", () => {
    setNow(1000);
    const sessionId = cache.createSession("user1", 5000, 10000);

    setNow(2000);
    expect(cache.touchSession(sessionId)).toBe(true);
    expect(cache.sessions.get(sessionId).lastAccess).toBe(2000);
  });

  test("touchSession devuelve false si expiró absoluteTimeout", () => {
    setNow(1000);
    const sessionId = cache.createSession("user1", 5000, 1000);

    setNow(3000); // ya expiró
    expect(cache.touchSession(sessionId)).toBe(false);
    expect(cache.sessions.has(sessionId)).toBe(false);
  });

  test("scheduledCleanup elimina sesiones expiradas", () => {
    setNow(1000);
    const sessionId = cache.createSession("user1", 500, 2000);

    cache.scheduledCleanup(1000);

    setNow(2000);
    jest.advanceTimersByTime(1000); // dispara cleanup

    expect(cache.sessions.has(sessionId)).toBe(false);

    cache.stopCleanup();
  });

  test("stopCleanup limpia el intervalo activo", () => {
    cache.scheduledCleanup(500);
    expect(cache.cleanupInterval).not.toBeNull();

    cache.stopCleanup();
    expect(cache.cleanupInterval).toBeNull();
  });
});
