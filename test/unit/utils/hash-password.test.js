import { makeHashPasswordLogic, comparePassword } from "../../../src/domain/utils/hash-password.js";
import bcrypt from "bcrypt";

describe("Password logic", () => {
  test("makeHashPasswordLogic should return a hashed password different from the original", async () => {
    const password = "mySecret123";

    const hashed = await makeHashPasswordLogic(password);

    expect(typeof hashed).toBe("string");
    expect(hashed).not.toBe(password);
    expect(hashed.length).toBeGreaterThan(20); // bcrypt hashes are usually > 50 chars
  });

  test("comparePassword should return true when password matches hash", async () => {
    const password = "correctPass";
    const hashed = await bcrypt.hash(password, 10);

    const result = await comparePassword(password, hashed);

    expect(result).toBe(true);
  });

  test("comparePassword should return false when password does not match hash", async () => {
    const password = "correctPass";
    const wrongPassword = "wrongPass";
    const hashed = await bcrypt.hash(password, 10);

    const result = await comparePassword(wrongPassword, hashed);

    expect(result).toBe(false);
  });
});
