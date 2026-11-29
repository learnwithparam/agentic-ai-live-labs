import { expect, test } from "bun:test";
import { checkSeededNames } from "./plain-english";

test("a seeded name fails in the page's own words and passes as a typed value", () => {
  expect(checkSeededNames("page.md", "It may be Dr. Okafor.").length).toBe(1);
  expect(checkSeededNames("page.md", 'Type `Email Dr. Okafor` now.').length).toBe(0);
});
