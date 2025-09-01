import { TempFileCache } from "../../../src/infrastructure/cache/TempFileCache.js";
import { jest } from "@jest/globals"; 

describe("TempFileCache", () => {
  let cache;

  beforeEach(() => {
    cache = new TempFileCache();
    jest.spyOn(Date, "now").mockImplementation(() => 1000); 
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("storeFile guarda un archivo con política TIME_BASED", () => {
    cache.storeFile("file1", "contenido", {
      type: cache.policies.TIME_BASED,
      value: 5000,
    });

    const stored = cache.files.get("file1");
    expect(stored).toBeDefined();
    expect(stored.policy).toBe(cache.policies.TIME_BASED);
    expect(stored.expiresAt).toBe(6000);
  });

  test("getFile devuelve contenido válido antes de expirar (TIME_BASED)", () => {
    cache.storeFile("file1", "contenido", {
      type: cache.policies.TIME_BASED,
      value: 5000,
    });

    Date.now.mockReturnValue(2000);
    expect(cache.getFile("file1")).toBe("contenido");
  });

  test("getFile elimina archivo expirado (TIME_BASED)", () => {
    cache.storeFile("file1", "contenido", {
      type: cache.policies.TIME_BASED,
      value: 500,
    });

    Date.now.mockReturnValue(2000); // pasó la expiración
    expect(cache.getFile("file1")).toBeNull();
    expect(cache.files.has("file1")).toBe(false);
  });

  test("getFile incrementa accessCount y respeta maxAccess (ACCESS_BASED)", () => {
    cache.storeFile("file1", "contenido", {
      type: cache.policies.ACCESS_BASED,
      value: 2,
    });

    expect(cache.getFile("file1")).toBe("contenido");
    expect(cache.getFile("file1")).toBe("contenido");
    expect(cache.getFile("file1")).toBeNull(); // superó maxAccess
  });

  test("storeFile reemplaza archivo existente y actualiza tamaño", () => {
    // archivo pequeño → se redondea a 0.1 MB
    cache.storeFile("file1", "abc", {
      type: cache.policies.TIME_BASED,
      value: 5000,
    });
    const size1 = cache.currentSizeMB;
  
    // archivo grande (>0.1 MB) → debe aumentar el size
    cache.storeFile("file1", "x".repeat(200000), {
      type: cache.policies.TIME_BASED,
      value: 5000,
    });
  
    expect(cache.currentSizeMB).toBeGreaterThan(size1);
  });
  

  test("_cleanupBySize elimina archivos más antiguos", () => {
    cache.maxSizeMB = 0.2; // muy pequeño para forzar cleanup
    cache.storeFile("old", "a".repeat(200000), {
      type: cache.policies.SIZE_BASED,
      value: null,
    });

    Date.now.mockReturnValue(2000);
    cache.storeFile("new", "b".repeat(200000), {
      type: cache.policies.SIZE_BASED,
      value: null,
    });

    expect(cache.files.has("old")).toBe(false);
    expect(cache.files.has("new")).toBe(true);
  });

  test("getFile devuelve null si archivo no existe", () => {
    expect(cache.getFile("inexistente")).toBeNull();
  });
});
