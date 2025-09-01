import { jest } from "@jest/globals";
import { AuthTokenCache } from "../../../src/infrastructure/cache/AuthTokenCache.js";

jest.useFakeTimers();

describe("AuthTokenCache", () => {
  let cache;
  const userId = "user123";

  beforeEach(() => {
    cache = new AuthTokenCache();
    jest.clearAllTimers();
    jest.clearAllMocks();
  });

  test("should create a token and validate it", () => {
    const token = cache.createToken(userId, 1000);
    expect(typeof token).toBe("string");

    const validatedUser = cache.validateToken(token);
    expect(validatedUser).toBe(userId);
  });

  test("should return null for non-existent token", () => {
    expect(cache.validateToken("fake_token")).toBeNull();
  });

  test("should invalidate token after expiration", () => {
    const token = cache.createToken(userId, 1000);
    jest.advanceTimersByTime(1500); // simulate time passing

    const validatedUser = cache.validateToken(token);
    expect(validatedUser).toBeNull();
  });

  test("should renew a valid token", () => {
    const token = cache.createToken(userId, 1000);
    const renewed = cache.renewToken(token, 2000);

    expect(renewed).toBe(true);
    expect(cache.validateToken(token)).toBe(userId);
  });

  test("should not renew expired token", () => {
    const token = cache.createToken(userId, 1000);
    jest.advanceTimersByTime(1500);

    const renewed = cache.renewToken(token, 2000);
    expect(renewed).toBe(false);
  });

  test("should revoke a token", () => {
    const token = cache.createToken(userId, 1000);
    const revoked = cache.revokeToken(token);

    expect(revoked).toBe(true);
    expect(cache.validateToken(token)).toBeNull();
  });

  test("should count only active tokens", () => {
    const token1 = cache.createToken(userId, 1000);
    const token2 = cache.createToken("user456", 500);

    jest.advanceTimersByTime(600); // token2 expires

    const activeCount = cache.getActiveTokens();
    expect(activeCount).toBe(1);
    expect(cache.validateToken(token1)).toBe(userId);
  });
});
