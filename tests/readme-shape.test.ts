import { describe, expect, test } from "bun:test";
import { pageFor, PARTS, shapeProblems } from "../scripts/readme";
import { loadLabs } from "../scripts/glossary";

const labs = await loadLabs();

describe("lab page shape", () => {
  test("every generated page has the five parts", () => {
    for (const { file, lab } of labs) expect({ file, problems: shapeProblems(pageFor(file, lab)) }).toEqual({ file, problems: [] });
  });

  test("a page missing a part fails", () => {
    const { file, lab } = labs[0];
    const page = pageFor(file, lab);
    for (const part of PARTS) {
      expect(shapeProblems(page.replace(`## ${part}`, "## Other")).length).toBeGreaterThan(0);
    }
  });

  test("a step without Expect or Fix fails", () => {
    const { file, lab } = labs[0];
    const page = pageFor(file, lab);
    expect(shapeProblems(page.replace("**Expect:**", "Result:")).join(" ")).toContain("no Expect line");
    expect(shapeProblems(page.replace("**Fix if stuck:**", "Fix:")).join(" ")).toContain("Fix if stuck");
  });

  test("a missing problem, caption, table or question fails", () => {
    const { file, lab } = labs[0];
    const page = pageFor(file, lab);
    expect(shapeProblems(page.replace("**The problem:**", "Problem:")).join(" ")).toContain("The problem");
    expect(shapeProblems(page.replaceAll("> **Shows:**", "Shows:")).join(" ")).toContain("caption");
    expect(shapeProblems(page.replace("| --- | --- |", "")).join(" ")).toContain("no table");
    expect(shapeProblems(page.replace("**Question:**", "Q:")).join(" ")).toContain("Question");
  });

  test("a step's Expect line does not say a single run prints the outcome word", () => {
    const { file, lab } = labs[0];
    expect(pageFor(file, lab)).not.toContain("the demo prints outcome:");
    expect(pageFor(file, lab)).toContain("The demo prints outcome:");
  });
});
