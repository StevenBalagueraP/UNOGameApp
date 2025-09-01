import { TTLCache } from "../../../src/infrastructure/cache/TTLCache.js";
import { jest } from "@jest/globals";

describe("TTLCache", () => {
  let cache;

  beforeEach(() => {
    cache = new TTLCache(3, 1000); // max 3 items, TTL 1s
    jest.useFakeTimers();
    jest.spyOn(Date, "now").mockImplementation(() => 1000);
  });

  afterEach(() => {
    jest.restoreAllMocks();
    jest.useRealTimers();
  });

  test("set y get devuelven valor válido antes de expirar", () => {
    cache.set("a", 1);
    expect(cache.get("a")).toBe(1);
  });

  test("get devuelve null si el valor expiró", () => {
    cache.set("a", 1);
    // simulamos que pasó el TTL
    Date.now.mockReturnValue(3000);
    expect(cache.get("a")).toBeNull();
  });

  test("set sobrescribe valor existente y resetea TTL", () => {
    cache.set("a", 1);
    Date.now.mockReturnValue(1500);
    cache.set("a", 2);
    expect(cache.get("a")).toBe(2);
  });

  test("eliminar key funciona correctamente", () => {
    cache.set("a", 1);
    cache.delete("a");
    expect(cache.get("a")).toBeNull();
  });

  test("clear elimina todos los elementos", () => {
    cache.set("a", 1);
    cache.set("b", 2);
    cache.clear();
    expect(cache.get("a")).toBeNull();
    expect(cache.get("b")).toBeNull();
  });

  test("respeta límite máximo y elimina primer elemento si está lleno", () => {
    cache.set("a", 1);
    cache.set("b", 2);
    cache.set("c", 3);

    // agregamos otro, debería eliminar "a"
    cache.set("d", 4);
    expect(cache.get("a")).toBeNull();
    expect(cache.get("b")).toBe(2);
    expect(cache.get("c")).toBe(3);
    expect(cache.get("d")).toBe(4);
  });

  test("elimina elementos expirados al setear si el cache está lleno", () => {
    cache.set("a", 1);
    cache.set("b", 2);
    cache.set("c", 3);

    // expiramos "a"
    Date.now.mockReturnValue(3000);
    cache.set("d", 4); // debe eliminar "a" y agregar "d"

    expect(cache.get("a")).toBeNull();
    expect(cache.get("d")).toBe(4);
  });
});
