# Keep noisy work apart

Each example triages forty CI build logs for the Bug Triage bot. A helper reads all the logs in its own context, and sends back a short report. Choose how the model acts with --model.

## 1. Hook & Goal

**The problem:**

Forty logs hold pages of quiet lines. If the main agent reads them all, its context is full of junk. The real failures are hard to find.

**Your goal:**
Run every case below and match each result. Then you can explain this idea. Keep noisy work out of the main context.

## 2. Picture & Mental Model

```mermaid
flowchart LR
  A["Main agent: clean context"] -->|"40 CI logs"| S["Subagent with its own context"]
  S -->|"only 5 lines"| A
```

> **Shows:** the story of "Keep noisy work apart" in one picture.

**In production.**

Give the helper its own model call and its own tools. Cap the size of the report. Log how much the helper read, so you can see a helper that reads too much.

![Give each helper its own fresh context.](../images/canvas/subagent-context.svg)

> **Shows:** Give each helper its own fresh context.

Step through [Give each helper its own fresh context](https://canvas.learnwithparam.com/case.html#teammates/29) one part at a time.

**New words.** Each word has one meaning in every lab.

| Word | Meaning |
| --- | --- |
| helper | A second agent with its own context, used for noisy work. |
| context | Everything an agent has read so far, which it keeps in its window. |
| report | The short answer a helper sends back. |

## 3. Hands-On Steps

Copy each command into your terminal. Run `bun run lab subagent-isolation` with nothing else to pick an example from a menu.

Step 1 shows the simple way that fails. Read what goes wrong, then read the rest.

### Step 1: NAIVE: the main agent reads everything

The main agent reads all forty logs by itself. Its space fills with quiet lines.

```bash
bun run lab subagent-isolation --question "Triage this week's CI logs." --naive
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: flooded for this case.

**Fix if stuck:**
Hand the logs to a helper.

### Step 2: A helper reads the logs

The helper reads the forty logs. The main agent keeps three short lines.

```bash
bun run lab subagent-isolation --question "Which builds failed this week, and why?"
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: clean for this case.

**Fix if stuck:**
Ask: Which lines does the main agent really need to answer?

### Step 3: A question about one test

The report names the coupon test in build-2 and build-3. It stays three short lines.

```bash
bun run lab subagent-isolation --question "Why did the coupon test break?"
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: clean for this case.

**Fix if stuck:**
Ask: Which lines does the main agent really need to answer?

### Step 4: A question about time outs

The helper finds one build that timed out. The main agent keeps the same short report.

```bash
bun run lab subagent-isolation --question "Did anything time out overnight?"
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: clean for this case.

**Fix if stuck:**
Ask: Which lines does the main agent really need to answer?

### Step 5: EDGE: the helper makes up a build

The helper lists a build that is not in the logs. The main agent checks the report and refuses it.

```bash
bun run lab subagent-isolation --question "Which builds failed for Acme?" --model invent
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: no-answer for this case.

**Fix if stuck:**
Ask: Which lines does the main agent really need to answer?

### Step 6: EDGE: the helper gets stuck

The helper never finishes. The main agent gets a short failure note, not the helper's whole log.

```bash
bun run lab subagent-isolation --question "Which builds failed before the launch?" --model stuck
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: no-answer for this case.

**Fix if stuck:**
Ask: Which lines does the main agent really need to answer?

### Step 7: Run every case at once

```bash
bun run lab subagent-isolation --demo
```

**Expect:** every case above runs one after another, and each one prints its result.

**Fix if stuck:**
Ask: Which lines does the main agent really need to answer?

### Step 8: Run the promise test

The helper reads the logs, and the main agent keeps only a short report. It checks every line of the report against the real logs before it answers.

```bash
bun test tests/promises/32.test.ts
```

**Expect:** the test passes.

**Fix if stuck:** If the test fails, the code does not do what the test expects. Read the failing line, then undo your last change.

To see the test do its job, break the rule in PART 1 on purpose. The test must fail. Then undo it.

**Stuck points.**

**Correct run:** The helper reads the forty logs. The main agent keeps only the short report, then checks it.

**Common wrong turn:** Letting the main agent read every log. Its context fills with quiet lines, and it can trust a made-up failure.

| What you see | What it means | Fix |
| --- | --- | --- |
| The demo prints outcome: flooded on the NAIVE case | The main agent read all forty logs | Hand the logs to a helper |
| The report is cut to the limit | The helper wrote more than the limit | This is correct. Read the report, not the log |
| A made-up build is refused | The check found a build that has no failure in the logs | This is correct. The check did its job |

## 4. Code Pointer

Open `labs/32-subagent-isolation.ts`. Read the code from the top. The file has only the code for the lesson.

The promise test is `tests/promises/32.test.ts`.

The code that draws the screen is in `show/`. You can skip it.

## 5. Self-Check

**Question:** Which lines does the main agent really need to answer?

**Answer:** The helper reads the forty logs. The main agent keeps only the short report, then checks it.

**Next:** [Handoffs between agents](33-handoffs.md)
