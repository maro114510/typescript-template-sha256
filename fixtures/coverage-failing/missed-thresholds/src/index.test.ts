import { expect, test } from "vitest";
import { sign } from "./index.ts";

test("sign names a positive number", () => {
  expect(sign(1)).toBe("not negative");
});
