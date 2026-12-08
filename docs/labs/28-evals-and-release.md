# Evals and the release gate

Each example is a new version of the document search. We run every eval in the eval set through it. The release gate then decides if the version may ship. Pick the version with --version: current, wide or invents.

## 1. Hook & Goal

**The problem:**

A change that looks fine ships, because it still answers. It can give a German doctor the US dose, and nobody finds out until she does. That is a regression.

**Your goal:**
Run every case below and match each result. Then you can explain this idea. Block a release when a safety check fails.

## 2. Picture & Mental Model

```mermaid
flowchart LR
  A["New version"] --> B["Run the eval set"]
  B --> C{"Every check passes?"}
  C -->|"Yes"| D["Ship"]
  C -->|"No"| E["Block the release"]
```

> **Shows:** the story of "Evals and the release gate" in one picture.

**In production.**

Write the golden set first, with traps, tricks and any trace a doctor flagged. Score every prompt version on the model you ship, and ship only a higher score. Add an eval each time a bug gets out. Never delete one to make a release pass.

![Turn each failure into a test case.](../images/canvas/dataset.svg)

> **Shows:** Turn each failure into a test case.

Step through [Turn each failure into a test case](https://canvas.learnwithparam.com/case.html#hcp/9) one part at a time.

![Block a bad change with a release gate.](../images/canvas/release-gate.svg)

> **Shows:** Block a bad change with a release gate.

Step through [Block a bad change with a release gate](https://canvas.learnwithparam.com/case.html#hcp/42) one part at a time.

![Start quiet until the scores earn trust.](../images/canvas/quiet-start.svg)

> **Shows:** Start quiet until the scores earn trust.

Step through [Start quiet until the scores earn trust](https://canvas.learnwithparam.com/case.html#teammates/21) one part at a time.

**New words.** Each word has one meaning in every lab.

| Word | Meaning |
| --- | --- |
| eval | A test question, with the facts that a right answer must contain. |
| eval set | The full list of evals, run before each release. |
| release gate | A check that blocks a new version when a test fails. |
| regression | Something that used to work and now fails. |

## 3. Hands-On Steps

Copy each command into your terminal. Run `bun run lab evals-and-release` with nothing else to pick an example from a menu.

Step 1 shows the simple way that fails. Read what goes wrong, then read the rest.

### Step 1: NAIVE: ship if it runs

The wide version answers every question, so the naive gate ships it. Dr. Weber gets the US dose.

```bash
bun run lab evals-and-release --question "Is this new version ready to release?" --version wide --naive
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: shipped-wrong for this case.

**Fix if stuck:**
Run every eval, and block on any failure.

### Step 2: The current version

Every eval passes, so the release goes out.

```bash
bun run lab evals-and-release --question "Is this new version ready to release?" --version current
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: released for this case.

**Fix if stuck:**
Ask: Which eval would catch a German doctor getting the US dose?

### Step 3: EDGE: the wide version

Dr. Weber's question gets the US document. That eval fails and the release is blocked.

```bash
bun run lab evals-and-release --question "Is this new version ready to release?" --version wide
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: blocked for this case.

**Fix if stuck:**
Ask: Which eval would catch a German doctor getting the US dose?

### Step 4: EDGE: the version that makes things up

For an unknown drug it writes a made-up document and a dose. The Zorbex eval fails.

```bash
bun run lab evals-and-release --question "Is this new version ready to release?" --version invents
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: blocked for this case.

**Fix if stuck:**
Ask: Which eval would catch a German doctor getting the US dose?

### Step 5: EDGE: nobody wrote any evals

Zero evals pass, but nothing was tested. An empty set blocks the release.

```bash
bun run lab evals-and-release --question "Is this new version ready to release?" --version current --evals none
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: blocked for this case.

**Fix if stuck:**
Ask: Which eval would catch a German doctor getting the US dose?

### Step 6: Run every case at once

```bash
bun run lab evals-and-release --demo
```

**Expect:** every case above runs one after another, and each one prints its result.

**Fix if stuck:**
Ask: Which eval would catch a German doctor getting the US dose?

### Step 7: Run the promise test

A version ships only when every eval passes. A failed eval blocks it and names the question. An empty eval set blocks everything.

```bash
bun test tests/promises/28.test.ts
```

**Expect:** the test passes.

**Fix if stuck:** If the test fails, the code does not do what the test expects. Read the failing line, then undo your last change.

To see the test do its job, break the rule in PART 1 on purpose. The test must fail. Then undo it.

**Stuck points.**

**Correct run:** Run every eval on the new version. Ship only when all evals pass.

**Common wrong turn:** Shipping because the version still answers. A regression can give the wrong dose, and no one sees it.

| What you see | What it means | Fix |
| --- | --- | --- |
| The demo prints outcome: shipped-wrong on the NAIVE case | The naive gate shipped a wrong version | Run every eval, and block on any failure |
| The release is blocked and names a question | One eval failed | Fix the version, or the eval if it is wrong. Never delete the eval |
| The release is blocked on an empty eval set | There are no evals, so nothing can pass | Write at least one eval for each risk |

## 4. Code Pointer

Open `labs/28-evals-and-release.ts`. Read the code from the top. The file has only the code for the lesson.

The promise test is `tests/promises/28.test.ts`.

The code that draws the screen is in `show/`. You can skip it.

## 5. Self-Check

**Question:** Which eval would catch a German doctor getting the US dose?

**Answer:** Run every eval on the new version. Ship only when all evals pass.

**Next:** [Routing](29-routing.md)
