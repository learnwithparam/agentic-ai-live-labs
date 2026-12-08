# Parallel workers

Each example researches a prospect's rival for a pitch. A worker reads each of four sources, and the workers run in parallel. Pick the prospect with --prospect. Make a source fail with --stuck or --crash, and name it: site, social, pricing or clients.

## 1. Hook & Goal

**The problem:**

Four slow sources one after another take four seconds. One stuck source holds up the whole note, and the team walks into the pitch with nothing.

**Your goal:**
Run every case below and match each result. Then you can explain this idea. Run workers side by side, then merge their results.

## 2. Picture & Mental Model

```mermaid
flowchart LR
  A["Pitch research"] --> W1["Site"]
  A --> W2["Social"]
  A --> W3["Pricing"]
  A --> W4["Clients"]
  W1 --> M["One writer merges"]
  W2 --> M
  W3 --> M
  W4 --> M
```

> **Shows:** the story of "Parallel workers" in one picture.

**In production.**

Give each worker its own result file, so none overwrites another. Set the deadline from how long the team can wait. The merge keeps the parts that came back.

![Run several workers at once.](../images/canvas/parallel-workers.svg)

> **Shows:** Run several workers at once.

Step through [Run several workers at once](https://canvas.learnwithparam.com/case.html#teammates/28) one part at a time.

**New words.** Each word has one meaning in every lab.

| Word | Meaning |
| --- | --- |
| parallel | At the same time, not one after another. |
| deadline | The time after which we stop waiting for a worker. |
| merge | Join pieces from several sources into one result. |
| worker | A program or agent that does one small part of a job. |

## 3. Hands-On Steps

Copy each command into your terminal. Run `bun run lab parallel-workers` with nothing else to pick an example from a menu.

Step 1 shows the simple way that fails. Read what goes wrong, then read the rest.

### Step 1: NAIVE: one source after another

The sources run in a line. Four seconds go by before the note is ready.

```bash
bun run lab parallel-workers --question "Research the rival of the bakery before Friday." --prospect prospect-bakery --naive
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: slow for this case.

**Fix if stuck:**
Start all workers at the same time.

### Step 2: Four workers at once

All four start together. The note is ready in about one second.

```bash
bun run lab parallel-workers --question "Research the rival of the bakery before Friday." --prospect prospect-bakery
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: complete for this case.

**Fix if stuck:**
Ask: What happens to the note if one source never answers?

### Step 3: A different prospect

The gym has a rival with a busy social feed. The same four workers still run at once.

```bash
bun run lab parallel-workers --question "Research the rival of the gym before Friday." --prospect prospect-gym
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: complete for this case.

**Fix if stuck:**
Ask: What happens to the note if one source never answers?

### Step 4: EDGE: one source is stuck

The social feed never answers. The lead stops that worker at the deadline and sends the rest.

```bash
bun run lab parallel-workers --question "Research the rival of the bakery before Friday." --prospect prospect-bakery --stuck social
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: partial for this case.

**Fix if stuck:**
Ask: What happens to the note if one source never answers?

### Step 5: EDGE: one worker crashes

The pricing worker dies. The note names the missing part, and the other three come through.

```bash
bun run lab parallel-workers --question "Research the rival of the bakery before Friday." --prospect prospect-bakery --crash pricing
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: partial for this case.

**Fix if stuck:**
Ask: What happens to the note if one source never answers?

### Step 6: Run every case at once

```bash
bun run lab parallel-workers --demo
```

**Expect:** every case above runs one after another, and each one prints its result.

**Fix if stuck:**
Ask: What happens to the note if one source never answers?

### Step 7: Run the promise test

All workers start at once. A worker that is late is stopped at the deadline, and one that crashes is named. One writer merges the parts that came back.

```bash
bun test tests/promises/31.test.ts
```

**Expect:** the test passes.

**Fix if stuck:** If the test fails, the code does not do what the test expects. Read the failing line, then undo your last change.

To see the test do its job, break the rule in PART 1 on purpose. The test must fail. Then undo it.

**Stuck points.**

**Correct run:** Start all workers at once. Stop a late worker at the deadline, and send the note with the parts that came back.

**Common wrong turn:** Running the sources one after another. A stuck source then holds up the whole note.

| What you see | What it means | Fix |
| --- | --- | --- |
| The demo prints outcome: slow on the NAIVE case | The sources ran one after another | Start all workers at the same time |
| A part is missing from the note | That worker missed the deadline | This is correct. Say which part is missing |
| A worker crashed | The crash is named in the note | Read the name, then fix that source |

## 4. Code Pointer

Open `labs/31-parallel-workers.ts`. Read the code from the top. The file has only the code for the lesson.

The promise test is `tests/promises/31.test.ts`.

The code that draws the screen is in `show/`. You can skip it.

## 5. Self-Check

**Question:** What happens to the note if one source never answers?

**Answer:** Start all workers at once. Stop a late worker at the deadline, and send the note with the parts that came back.

**Next:** [Subagents with their own context](32-subagent-isolation.md)
