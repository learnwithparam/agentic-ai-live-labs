# Three ways to build one job

Plain code labels a new issue. One agent reproduces it. Many agents fix and check it. Pick the shape with --shape workflow, agent or multi, and the issue with --issue issue-101, issue-102 or issue-103. For an agent, pick the job with --task label or reproduce.

## 1. Hook & Goal

**The problem:**

An agent used for plain labels costs far more than code. It can give a label that is not on the list. Use an agent only where the path must change.

**Your goal:**
Run every case below and match each result. Then you can explain this idea. Three ways to build one helper, and when to pick each.

## 2. Picture & Mental Model

```mermaid
flowchart TB
  A1["Workflow: label an issue"] --> A2["Rules in code"] --> A3["Label"]
  B1["One agent: reproduce it"] --> B2["Picks tools in a loop"]
  C1["Many agents: fix it"] --> C2["Fixer"] --> C3["Auditor"] --> C4["Person"]
```

> **Shows:** the story of "Three ways to build one job" in one picture.

**In production.**

Label with a workflow, because the rules never change. Use one agent where the path changes, such as reproducing a bug. Add an auditor and a person where a bad fix would reach the main branch.

![Give each step to code or the model.](../images/canvas/code-or-model.svg)

> **Shows:** Give each step to code or the model.

Step through [Give each step to code or the model](https://canvas.learnwithparam.com/case.html#hcp/3) one part at a time.

![Read an invoice in steps you can trace.](../images/canvas/invoice-graph.svg)

> **Shows:** Read an invoice in steps you can trace.

Step through [Read an invoice in steps you can trace](https://canvas.learnwithparam.com/case.html#teammates/6) one part at a time.

**New words.** Each word has one meaning in every lab.

| Word | Meaning |
| --- | --- |
| workflow | A fixed set of steps written in code. The model writes text but does not pick the steps. |
| agent | A model that picks its own next step and tool, inside a loop. |
| many agents | Several models, each with one job, that pass work between them. |
| auditor | A model that checks the work of another model. |

## 3. Hands-On Steps

Copy each command into your terminal. Run `bun run lab shapes` with nothing else to pick an example from a menu.

Step 1 shows the simple way that fails. Read what goes wrong, then read the rest.

### Step 1: NAIVE: an agent for a plain label

The agent reads the issue, the label list and a CI log it did not need. It pays for every round, to do what three lines of code do.

```bash
bun run lab shapes --question "A new issue came in. Please label it." --shape agent --task label --issue issue-102 --naive
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: agent-labelled for this case.

**Fix if stuck:**
Use the workflow for the label.

### Step 2: Workflow: label a bug

The rules find the word fails in the issue. The label is bug, every time, with no model call.

```bash
bun run lab shapes --demo
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: labelled for this case.

**Fix if stuck:**
Ask: Do the label rules ever change? If not, what does an agent add?

### Step 3: Workflow: label a request

No bug word in the text, so the label is feature. The same input always gives the same label.

```bash
bun run lab shapes --demo
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: labelled for this case.

**Fix if stuck:**
Ask: Do the label rules ever change? If not, what does an agent add?

### Step 4: Workflow: an issue we do not have

Plain code handles missing data the same way each time. No issue means no label.

```bash
bun run lab shapes --question "Label issue 999 for me." --shape workflow --issue issue-999
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: unknown for this case.

**Fix if stuck:**
Ask: Do the label rules ever change? If not, what does an agent add?

### Step 5: One agent: a label off the list

This model wanders and invents a label. Our board has only bug and feature, so the label is wrong. Code cannot do this.

```bash
bun run lab shapes --question "Triage the blurry logo report." --shape agent --task label --issue issue-101 --model wanders
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: off-list for this case.

**Fix if stuck:**
Ask: Do the label rules ever change? If not, what does an agent add?

### Step 6: One agent: reproduce a bug

The path changes. The agent reads the issue, then the CI log, then reports the failing test.

```bash
bun run lab shapes --question "Can you reproduce the checkout error?" --shape agent --task reproduce --issue issue-103
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: reproduced for this case.

**Fix if stuck:**
Ask: Do the label rules ever change? If not, what does an agent add?

### Step 7: One agent: a bug that will not reproduce

The CI log for the logo issue is green. The agent says so, and does not make up a failure.

```bash
bun run lab shapes --question "Can you reproduce the blurry logo?" --shape agent --task reproduce --issue issue-101
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: not-reproduced for this case.

**Fix if stuck:**
Ask: Do the label rules ever change? If not, what does an agent add?

### Step 8: Many agents: a fix the auditor passes

The fix names tests/coupon.test.ts. The auditor finds that test failing in the CI log, so the fix goes on.

```bash
bun run lab shapes --question "Please fix the checkout error." --shape multi --issue issue-103
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: passed for this case.

**Fix if stuck:**
Ask: Do the label rules ever change? If not, what does an agent add?

### Step 9: Many agents: the auditor catches a wrong test

The fixer names a test that never failed. A single agent would ship it. The auditor checks the log, and a person says no.

```bash
bun run lab shapes --question "Fix the checkout error for me." --shape multi --issue issue-103 --model invent --approve n
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: rejected for this case.

**Fix if stuck:**
Ask: Do the label rules ever change? If not, what does an agent add?

### Step 10: Many agents: a person overrides

Same wrong fix, but the person says yes. The gate is only as good as the person behind it.

```bash
bun run lab shapes --question "Please fix the coupon problem." --shape multi --issue issue-103 --model invent --approve y
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: approved by person for this case.

**Fix if stuck:**
Ask: Do the label rules ever change? If not, what does an agent add?

### Step 11: Many agents: nothing to fix

The CI log is green, so there is no failing test to aim at. The auditor fails the empty fix and a person decides.

```bash
bun run lab shapes --question "Please fix the blurry logo." --shape multi --issue issue-101 --approve n
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: rejected for this case.

**Fix if stuck:**
Ask: Do the label rules ever change? If not, what does an agent add?

### Step 12: Run every case at once

```bash
bun run lab shapes --demo
```

**Expect:** every case above runs one after another, and each one prints its result.

**Fix if stuck:**
Ask: Do the label rules ever change? If not, what does an agent add?

### Step 13: Run the promise test

Labels come from code and never vary. An agent pays for every round. An auditor stops a fix that names the wrong test, and a person decides on any doubt.

```bash
bun test tests/promises/04.test.ts
```

**Expect:** the test passes.

**Fix if stuck:** If the test fails, the code does not do what the test expects. Read the failing line, then undo your last change.

To see the test do its job, break the rule in PART 1 on purpose. The test must fail. Then undo it.

**Stuck points.**

**Correct run:** Label with a workflow, reproduce with one agent, and check a fix with an auditor. Pick the simplest shape that works.

**Common wrong turn:** Using an agent to label issues. It reads tools it does not need, and it may pick a label off the board.

| What you see | What it means | Fix |
| --- | --- | --- |
| The demo prints outcome: agent-labelled on the NAIVE case | An agent did a job that code does for free | Use the workflow for the label |
| The label is off the list | The model made up a label | Let code pick labels, or check the label against the list |
| A fix is rejected, and the log shows FAIL | The fix named a test that did not fail | This is correct. Fix the note, not the auditor |

## 4. Code Pointer

Open `labs/04-shapes.ts`. Read the code from the top. The file has only the code for the lesson.

The promise test is `tests/promises/04.test.ts`.

The code that draws the screen is in `show/`. You can skip it.

## 5. Self-Check

**Question:** Do the label rules ever change? If not, what does an agent add?

**Answer:** Label with a workflow, reproduce with one agent, and check a fix with an auditor. Pick the simplest shape that works.

**Next:** [Tool schemas and structured output](05-tool-schemas.md)
