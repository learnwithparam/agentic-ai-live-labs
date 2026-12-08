# Traces and the audit ledger

Each example answers Dr Weber, writes the trace, and then someone edits the file. Pick the edit with --tamper: edit, delete, cut or rewrite. Then we check the hash chain against the saved head.

## 1. Hook & Goal

**The problem:**

A month later someone asks why the bot said 5mg. A plain log can be edited to tell any story, and nobody can tell.

**Your goal:**
Run every case below and match each result. Then you can explain this idea. Record every step in a chain that shows any edit.

## 2. Picture & Mental Model

```mermaid
flowchart LR
  A["Record 1"] -->|"fingerprint"| B["Record 2"]
  B -->|"fingerprint"| C["Record 3"]
  C --> D{"Any line changed?"}
  D -->|"Yes"| X["Checker catches the edit"]
  D -->|"No"| OK["Trace is intact"]
```

> **Shows:** the story of "Traces and the audit ledger" in one picture.

**In production.**

Send each line to storage that cannot be changed. Save the head in a second place with a different owner. Check the chain on a schedule.

![Record every step the agent takes in a trace.](../images/canvas/trace.svg)

> **Shows:** Record every step the agent takes in a trace.

Step through [Record every step the agent takes in a trace](https://canvas.learnwithparam.com/case.html#hcp/6) one part at a time.

**New words.** Each word has one meaning in every lab.

| Word | Meaning |
| --- | --- |
| trace | A record of every step that a run took. |
| fingerprint | A short code made from a text. Change one letter and the code changes. |
| hash chain | A list where each line stores the fingerprint of the line before it. |
| head | The last fingerprint, saved where an edit to the list cannot reach it. |

## 3. Hands-On Steps

Copy each command into your terminal. Run `bun run lab traces-and-audit` with nothing else to pick an example from a menu.

Step 1 shows the simple way that fails. Read what goes wrong, then read the rest.

### Step 1: NAIVE: a plain log

Someone changes the document id in the log. The file still reads fine, and nothing notices.

```bash
bun run lab traces-and-audit --question "What is the adult dose of Cardioza in Germany?" --hcp dr-weber --tamper edit --naive
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: unnoticed for this case.

**Fix if stuck:**
Chain each line to the one before, and check the head.

### Step 2: Nobody touches the trace

Every line is in order and every fingerprint matches.

```bash
bun run lab traces-and-audit --question "What is the dose of Cardioza?" --hcp dr-weber
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: intact for this case.

**Fix if stuck:**
Ask: If one line changed, which fingerprint would stop matching?

### Step 3: EDGE: one word is changed

The document id in the result line is changed. The fingerprint of that line no longer matches.

```bash
bun run lab traces-and-audit --question "What is the dose of Cardioza?" --hcp dr-weber --tamper edit
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: caught for this case.

**Fix if stuck:**
Ask: If one line changed, which fingerprint would stop matching?

### Step 4: EDGE: a line is removed

The search line is deleted. The next line points at a line that is gone.

```bash
bun run lab traces-and-audit --question "What is the dose of Cardioza?" --hcp dr-weber --tamper delete
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: caught for this case.

**Fix if stuck:**
Ask: If one line changed, which fingerprint would stop matching?

### Step 5: EDGE: the end is cut off

The answer line is removed. The chain is still fine, but the last fingerprint is not the saved one.

```bash
bun run lab traces-and-audit --question "What is the dose of Cardioza?" --hcp dr-weber --tamper cut
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: caught for this case.

**Fix if stuck:**
Ask: If one line changed, which fingerprint would stop matching?

### Step 6: EDGE: the whole file is rewritten

Someone edits a line and works every fingerprint out again. The chain is fine, but the head is not the saved one.

```bash
bun run lab traces-and-audit --question "What is the dose of Cardioza?" --hcp dr-weber --tamper rewrite
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: caught for this case.

**Fix if stuck:**
Ask: If one line changed, which fingerprint would stop matching?

### Step 7: Run every case at once

```bash
bun run lab traces-and-audit --demo
```

**Expect:** every case above runs one after another, and each one prints its result.

**Fix if stuck:**
Ask: If one line changed, which fingerprint would stop matching?

### Step 8: Run the promise test

Every step is written down. Each line holds a fingerprint of the line before it. The chain is checked against the saved head, and it finds any edit.

```bash
bun test tests/promises/27.test.ts
```

**Expect:** the test passes.

**Fix if stuck:** If the test fails, the code does not do what the test expects. Read the failing line, then undo your last change.

To see the test do its job, break the rule in PART 1 on purpose. The test must fail. Then undo it.

**Stuck points.**

**Correct run:** Write each step with a fingerprint of the one before it. Check the chain against the saved head.

**Common wrong turn:** Trusting a plain log. Someone can edit it to tell any story, and nothing shows the edit.

| What you see | What it means | Fix |
| --- | --- | --- |
| The demo prints outcome: unnoticed on the NAIVE case | The edit in the plain log was not seen | Chain each line to the one before, and check the head |
| The check reports a broken line | A line was changed, removed or cut | Restore the file from the saved copy, then find who changed it |
| The head matches but the check fails | The head was saved where the trace is kept | Save the head somewhere with a different owner |

## 4. Code Pointer

Open `labs/27-traces-and-audit.ts`. Read the code from the top. The file has only the code for the lesson.

The promise test is `tests/promises/27.test.ts`.

The code that draws the screen is in `show/`. You can skip it.

## 5. Self-Check

**Question:** If one line changed, which fingerprint would stop matching?

**Answer:** Write each step with a fingerprint of the one before it. Check the chain against the saved head.

**Next:** [Evals and the release gate](28-evals-and-release.md)
