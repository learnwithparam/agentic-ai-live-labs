// bun scripts/readme.ts --write   writes docs/labs/*.md, one page per lab, and the lab index in README.md
// bun scripts/readme.ts --check   fails if a page or the README index is missing or out of date (bun run check runs this)
//
// The page is made from the lab's own words (about, terms, challenge, promise, production, cases)
// and its picture in src/pictures.ts, so it cannot drift from the code. Nobody writes these by hand.
// The drawings under "In production" come from src/drawings.ts, which lwp-canvas writes.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { DRAWINGS } from "../src/drawings";
import { GLOSSARY, type Word } from "../src/glossary";
import { PICTURES } from "../src/pictures";
import { STUCK } from "../src/stuck";
import { LABS, TRACKS, slugFromFile } from "../src/roadmap";
import { shellWord } from "../src/runner";
import type { Case, Lab } from "../src/runner";
import { labFile } from "./path";

const FOLDER = "docs/labs";
const README = "README.md";
const INDEX_START = "<!-- AUTO_LAB_INDEX_START -->";
const INDEX_END = "<!-- AUTO_LAB_INDEX_END -->";

function cell(text: string): string {
  return text.replaceAll("|", "/").replaceAll("\n", " ");
}

// The command that runs one case by itself. It uses the concept name, so it never goes stale.
export function commandFor(file: string, item: Case): string {
  const name = slugFromFile(file);
  if (item.question.length > 50) return `bun run lab ${name} --demo`;
  let command = `bun run lab ${name} --question "${item.question}"`;
  const flags = item.flags || {};
  for (const key of Object.keys(flags)) {
    const value = flags[key];
    command += value === "true" ? ` --${key}` : ` --${key} ${shellWord(value)}`;
  }
  return command;
}

// A new word, read from the glossary. A missing id is an error, never a blank.
export function wordOf(id: string): Word {
  const entry = GLOSSARY[id];
  if (!entry) throw new Error(`No glossary entry "${id}". Add it to src/glossary.ts.`);
  return entry;
}

// The picture of the lab's story. Every lab needs one, so a page is never missing it.
export function pictureOf(file: string): string {
  const slug = slugFromFile(file);
  const picture = PICTURES[slug];
  if (!picture) throw new Error(`No picture for "${slug}". Add it to src/pictures.ts.`);
  return picture;
}

// The system drawings this lab belongs to. A lab with none, or a missing file, is an error.
export function drawingsOf(file: string): string[] {
  const slug = slugFromFile(file);
  const list = DRAWINGS[slug];
  if (!list?.length) throw new Error(`No drawing for "${slug}". Run bun run drawings in lwp-canvas.`);
  return list.flatMap((drawing) => {
    const path = `docs/images/canvas/${drawing.file}`;
    if (!existsSync(path)) throw new Error(`${path} is missing. Run bun run drawings in lwp-canvas.`);
    const link = `Step through [${drawing.title}](${drawing.href}) one part at a time.`;
    return [`![${drawing.title}.](../images/canvas/${drawing.file})`, "", `> **Shows:** ${drawing.title}.`, "", link, ""];
  });
}

// Every lab page has these five parts, in this order. The same words are used by the teach repo.
export const PARTS = ["1. Hook & Goal", "2. Picture & Mental Model", "3. Hands-On Steps", "4. Code Pointer", "5. Self-Check"];

// The fix for one step. A stuck row that names the step's outcome wins. Otherwise the lab's own hint is asked.
function fixFor(name: string, outcome: string): string {
  const entry = STUCK[name];
  const row = entry.rows.find(([see]) => see.toLowerCase().includes(`outcome: ${outcome.toLowerCase()}`));
  if (row) return `${row[2]}.`;
  return `Ask: ${entry.hint}`;
}

export function pageFor(file: string, lab: Lab): string {
  const name = slugFromFile(file);
  const road = LABS.find((item) => item.slug === name);
  if (!road) throw new Error(`No roadmap entry for "${name}". Add it to src/roadmap.ts.`);
  const entry = STUCK[name];
  if (!entry) throw new Error(`No stuck points for "${name}". Add them to src/stuck.ts.`);
  if (!lab.challenge) throw new Error(`No challenge for "${name}". Add it to the lab.`);
  const out: string[] = [`# ${lab.title}`, "", lab.about, ""];

  out.push(`## ${PARTS[0]}`, "");
  if (lab.app) out.push("**The app:**", "", lab.app, "");
  out.push("**The problem:**", "", lab.challenge, "");
  out.push("**Your goal:**", `Run every case below and match each result. Then you can explain this idea. ${road.idea}`, "");

  out.push(`## ${PARTS[1]}`, "");
  out.push("```mermaid", pictureOf(file), "```", "", `> **Shows:** the story of "${lab.title}" in one picture.`, "");
  if (lab.production) out.push("**In production.**", "", lab.production, "");
  out.push(...drawingsOf(file));
  if (lab.terms) {
    out.push("**New words.** Each word has one meaning in every lab.", "");
    out.push("| Word | Meaning |", "| --- | --- |");
    for (const id of lab.terms) out.push(`| ${cell(wordOf(id).word)} | ${cell(wordOf(id).meaning)} |`);
    out.push("");
  }

  out.push(`## ${PARTS[2]}`, "");
  out.push(`Copy each command into your terminal. Run \`bun run lab ${name}\` with nothing else to pick an example from a menu.`, "");
  if (lab.cases[0].title.startsWith("NAIVE")) out.push("Step 1 shows the simple way that fails. Read what goes wrong, then read the rest.", "");
  lab.cases.forEach((item, index) => {
    out.push(`### Step ${index + 1}: ${item.title}`, "", item.why, "");
    out.push("```bash", commandFor(file, item), "```", "");
    out.push(`**Expect:** the run ends with a box that shows the result. The demo prints outcome: ${item.expect} for this case.`, "");
    out.push("**Fix if stuck:**", fixFor(name, item.expect), "");
  });
  let step = lab.cases.length + 1;
  out.push(`### Step ${step}: Run every case at once`, "", "```bash", `bun run lab ${name} --demo`, "```", "");
  out.push("**Expect:** every case above runs one after another, and each one prints its result.", "");
  out.push("**Fix if stuck:**", `Ask: ${entry.hint}`, "");
  if (lab.promise) {
    step += 1;
    out.push(`### Step ${step}: Run the promise test`, "", lab.promise, "");
    out.push("```bash", `bun test tests/promises/${file.slice(0, 2)}.test.ts`, "```", "");
    out.push("**Expect:** the test passes.", "");
    out.push("**Fix if stuck:** If the test fails, the code does not do what the test expects. Read the failing line, then undo your last change.", "");
    out.push("To see the test do its job, break the rule in PART 1 on purpose. The test must fail. Then undo it.", "");
  }
  out.push("**Stuck points.**", "");
  out.push(`**Correct run:** ${entry.correct}`, "");
  out.push(`**Common wrong turn:** ${entry.wrong}`, "");
  out.push("| What you see | What it means | Fix |", "| --- | --- | --- |");
  for (const [see, means, fix] of entry.rows) out.push(`| ${cell(see)} | ${cell(means)} | ${cell(fix)} |`);
  out.push("");

  out.push(`## ${PARTS[3]}`, "");
  out.push(`Open \`labs/${file}\`. Read the code from the top. The file has only the code for the lesson.`, "");
  if (lab.promise) out.push(`The promise test is \`tests/promises/${file.slice(0, 2)}.test.ts\`.`, "");
  out.push("The code that draws the screen is in `show/`. You can skip it.", "");

  const position = LABS.findIndex((item) => item.slug === name);
  const next = LABS[position + 1];
  out.push(`## ${PARTS[4]}`, "");
  out.push(`**Question:** ${entry.hint}`, "");
  out.push(`**Answer:** ${entry.correct}`, "");
  out.push(next ? `**Next:** [${next.title}](${labFile(next).replace(".ts", ".md")})` : "**Next:** Go back to the [lab index](../../README.md).", "");
  return out.join("\n");
}

// The problems in one page's shape, as plain messages. An empty list means the page has all five parts.
export function shapeProblems(text: string): string[] {
  const sections: Record<string, string[]> = {};
  let current = "";
  let fenced = false;
  for (const line of text.split("\n")) {
    if (line.startsWith("```")) fenced = !fenced;
    const heading = !fenced && /^## (.+)$/.exec(line);
    if (heading) {
      current = heading[1].trim();
      sections[current] = [];
    } else if (current) sections[current].push(line);
  }
  const found = Object.keys(sections);
  if (found.join("|") !== PARTS.join("|")) return [`the ## headings are "${found.join('", "')}"; a lab page has exactly "${PARTS.join('", "')}", in that order`];
  const body = (part: string) => sections[part].join("\n");
  const problems: string[] = [];
  if (!/\*\*The problem:\*\*/.test(body(PARTS[0]))) problems.push('part 1 has no "**The problem:**" line');
  if (!/\*\*Your goal:\*\*/.test(body(PARTS[0]))) problems.push('part 1 has no "**Your goal:**" line');
  const picture = body(PARTS[1]);
  if (!/```mermaid/.test(picture) && !/^!\[[^\]]*\]\([^)]+\)/m.test(picture)) problems.push("part 2 has no picture");
  if (!/^> \*\*Shows:\*\* .+/m.test(picture)) problems.push('part 2 has no "> **Shows:**" caption');
  if (!/^\|[\s:|-]+\|\s*$/m.test(picture)) problems.push("part 2 has no table");
  const steps = body(PARTS[2]).split(/^### /m).slice(1);
  if (steps.length === 0) problems.push('part 3 has no "### Step N:" heading');
  for (const each of steps) {
    const title = each.split("\n")[0].trim();
    if (!/^Step \d+: \S/.test(title)) problems.push(`step heading "${title.slice(0, 40)}" must read "Step N: what you do"`);
    if (!/\*\*Expect:\*\*/.test(each)) problems.push(`step "${title.slice(0, 40)}" has no Expect line`);
    if (!/\*\*Fix if stuck:\*\*/.test(each)) problems.push(`step "${title.slice(0, 40)}" has no "**Fix if stuck:**" line`);
  }
  if (!/`[^`]+`/.test(body(PARTS[3]))) problems.push("part 4 names no file in backticks");
  if (!/\*\*Question:\*\*/.test(body(PARTS[4]))) problems.push('part 5 has no "**Question:**" line');
  if (!/\*\*Answer:\*\*/.test(body(PARTS[4]))) problems.push('part 5 has no "**Answer:**" line');
  if (!/\*\*Next:\*\*/.test(body(PARTS[4]))) problems.push('part 5 has no "**Next:**" line');
  return problems;
}

// The lab index in README.md. It sits between two markers and is rewritten on every check.
export function indexFor(): string {
  const out: string[] = [];
  for (const track of TRACKS) {
    out.push(`### ${track.name}`, "", `*${track.idea}*`, "");
    out.push("| Lab | Run it | Guide |", "| --- | --- | --- |");
    for (const lab of LABS.filter((item) => item.track === track.id)) {
      const page = labFile(lab).replace(".ts", ".md");
      out.push(`| ${lab.title} | \`bun run lab ${lab.slug} --demo\` | [Read](${FOLDER}/${page}) |`);
    }
    out.push("");
  }
  return out.join("\n").trimEnd();
}

export function withIndex(readme: string): string {
  const start = readme.indexOf(INDEX_START);
  const end = readme.indexOf(INDEX_END);
  if (start < 0 || end < start) throw new Error(`README.md needs ${INDEX_START} and ${INDEX_END} markers.`);
  return `${readme.slice(0, start + INDEX_START.length)}\n${indexFor()}\n${readme.slice(end)}`;
}

async function pages(): Promise<Record<string, string>> {
  const result: Record<string, string> = {};
  for (const file of readdirSync("labs").sort()) {
    if (!/^\d\d-.*\.ts$/.test(file)) continue;
    const place = existsSync(`show/${file}`) ? "show" : "labs";
    const loaded = await import(`../${place}/${file}`);
    result[`${FOLDER}/${file.replace(".ts", ".md")}`] = pageFor(file, loaded.lab);
  }
  result[README] = withIndex(readFileSync(README, "utf8"));
  return result;
}

const mode = process.argv[2];
if (import.meta.main) {
  const all = await pages();
  if (mode === "--write") {
    mkdirSync(FOLDER, { recursive: true });
    for (const name of Object.keys(all)) writeFileSync(name, all[name]);
    console.log(`Wrote ${Object.keys(all).length} files: the lab pages and the README index.`);
  } else {
    const stale = Object.keys(all).filter((name) => !existsSync(name) || readFileSync(name, "utf8") !== all[name]);
    if (stale.length > 0) {
      console.error(`Out of date: ${stale.join(", ")}. Run: bun scripts/readme.ts --write`);
      process.exit(1);
    }
    const shape = Object.keys(all).filter((name) => name !== README).flatMap((name) => shapeProblems(all[name]).map((problem) => `${name}: ${problem}`));
    if (shape.length > 0) {
      console.error(shape.join("\n"));
      process.exit(1);
    }
    console.log("The lab pages and the README index are up to date, and every page has the five parts.");
  }
}
