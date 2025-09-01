import { LRUCache } from "../../../src/infrastructure/cache/LRUCache.js";
import { jest } from "@jest/globals";

describe("LRUCache", () => {
  let cache;

  beforeEach(() => {
    cache = new LRUCache(3); // max = 3 para pruebas
  });

  test("debería insertar y obtener valores", () => {
    cache.set("a", 1);
    cache.set("b", 2);

    expect(cache.get("a")).toBe(1);
    expect(cache.get("b")).toBe(2);
  });

  test("debería devolver null si la clave no existe", () => {
    expect(cache.get("x")).toBeNull();
  });

  test("debería mover el elemento al final (más usado recientemente) al hacer get", () => {
    cache.set("a", 1);
    cache.set("b", 2);
    cache.set("c", 3);

    // accedemos "a" para que sea el más reciente
    cache.get("a");

    // insertamos "d", debería eliminar "b" (el menos usado)
    cache.set("d", 4);

    expect(cache.has("b")).toBe(false);
    expect(cache.has("a")).toBe(true);
    expect(cache.has("c")).toBe(true);
    expect(cache.has("d")).toBe(true);
  });

  test("debería sobrescribir un valor si la clave ya existe", () => {
    cache.set("a", 1);
    cache.set("a", 99);

    expect(cache.get("a")).toBe(99);
  });

  test("debería eliminar una clave con delete", () => {
    cache.set("a", 1);
    cache.delete("a");

    expect(cache.has("a")).toBe(false);
    expect(cache.get("a")).toBeNull();
  });

  test("debería limpiar todo el cache con clear", () => {
    cache.set("a", 1);
    cache.set("b", 2);

    cache.clear();

    expect(cache.has("a")).toBe(false);
    expect(cache.has("b")).toBe(false);
    expect(cache.get("a")).toBeNull();
  });

  test("debería eliminar el elemento menos usado cuando se excede max", () => {
    cache.set("a", 1);
    cache.set("b", 2);
    cache.set("c", 3);
    cache.set("d", 4); // esto debería eliminar "a"

    expect(cache.has("a")).toBe(false);
    expect(cache.has("b")).toBe(true);
    expect(cache.has("c")).toBe(true);
    expect(cache.has("d")).toBe(true);
  });
});
