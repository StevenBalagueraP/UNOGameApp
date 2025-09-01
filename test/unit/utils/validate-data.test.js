import { validateData } from "../../../src/domain/utils/validate-data.js";

describe("validateData", () => {
  it("✅ devuelve true si todos los campos requeridos existen y son truthy", () => {
    const data = { name: "Alice", age: 25, active: true };
    const requiredFields = ["name", "age"];
    expect(validateData(data, requiredFields)).toBe(true);
  });

  it("❌ devuelve false si falta un campo requerido", () => {
    const data = { name: "Alice", active: true };
    const requiredFields = ["name", "age"];
    expect(validateData(data, requiredFields)).toBe(false);
  });

  it("❌ devuelve false si un campo requerido existe pero es falsy", () => {
    const data = { name: "Alice", age: 0 }; // 0 es falsy
    const requiredFields = ["name", "age"];
    expect(validateData(data, requiredFields)).toBe(false);
  });

  it("✅ devuelve true si no hay campos requeridos", () => {
    const data = { anything: "value" };
    const requiredFields = [];
    expect(validateData(data, requiredFields)).toBe(true);
  });

  it("❌ devuelve false si data está vacío y requiredFields no", () => {
    const data = {};
    const requiredFields = ["name"];
    expect(validateData(data, requiredFields)).toBe(false);
  });
});
