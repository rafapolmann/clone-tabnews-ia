import { expect, test, vi } from "vitest";

const unused = 1;
vi.mock("pg");

test("deve falhar sem executar o expect", () => {
  [].forEach((value) => expect(value).toBe(1));
});
