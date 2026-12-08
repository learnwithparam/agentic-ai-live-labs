# Plan, then act

Each example is a job for the Chief of Staff bot, or a plan someone typed. The model writes the plan. The code checks the plan before any step runs, and Maya approves it if a step is risky.

## 1. Hook & Goal

**The problem:**

Step by step, the bot forgets what it did and books the room twice. A risky step, such as booking a room, cannot be undone.

**Your goal:**
Run every case below and match each result. Then you can explain this idea. Write the plan first and tick off each step.

## 2. Picture & Mental Model

```mermaid
flowchart LR
  A["Maya: prep me for the board"] --> P["Bot writes the whole plan"]
  P --> B{"Plan is safe?"}
  B -->|"No"| X["Run nothing"]
  B -->|"Books a room"| W["Maya approves first"]
  B -->|"Yes"| C["Run each step in order"]
  W --> C
```

> **Shows:** the story of "Plan, then act" in one picture.

**In production.**

Show Maya the plan and keep it with the run. Then compare what ran with the plan.

![Let the agent check its own search.](../images/canvas/self-check.svg)

> **Shows:** Let the agent check its own search.

Step through [Let the agent check its own search](https://canvas.learnwithparam.com/case.html#hcp/19) one part at a time.

**New words.** Each word has one meaning in every lab.

| Word | Meaning |
| --- | --- |
| plan | A list of steps, written before the first step runs. |
| risky step | A step that cannot be undone, such as booking a room. |

## 3. Hands-On Steps

Copy each command into your terminal. Run `bun run lab plan-then-act` with nothing else to pick an example from a menu.

Step 1 shows the simple way that fails. Read what goes wrong, then read the rest.

### Step 1: NAIVE: act with no plan

The bot sees only the last result. It books the room, then books it again after the agenda.

```bash
bun run lab plan-then-act --question "Prep me for Thursday's board meeting." --naive
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: ran-unchecked for this case.

**Fix if stuck:**
Write the plan first, and check it before step one.

### Step 2: A safe plan

Papers, numbers, agenda. Nothing risky, so it runs.

```bash
bun run lab plan-then-act --question "Draft the agenda for the board meeting."
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: done for this case.

**Fix if stuck:**
Ask: Which step can never be undone? Should it run before Maya checks?

### Step 3: A plan that books a room

A booking cannot be undone. Nothing runs until Maya approves, not even the safe steps.

```bash
bun run lab plan-then-act --question "Prep me for Thursday's board meeting."
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: needs-approval for this case.

**Fix if stuck:**
Approve the plan, or stop it.

### Step 4: The same plan, approved

Maya said yes, so every step runs, and the room is booked once.

```bash
bun run lab plan-then-act --question "Prep me for Thursday's board meeting." --approve
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: done for this case.

**Fix if stuck:**
Ask: Which step can never be undone? Should it run before Maya checks?

### Step 5: A plan with a tool we never gave

A typed plan. There is no pay_invoice tool. The plan is rejected, and the calendar is never read.

```bash
bun run lab plan-then-act --demo
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: rejected for this case.

**Fix if stuck:**
Ask: Which step can never be undone? Should it run before Maya checks?

### Step 6: EDGE: a plan that books twice

The same booking appears two times. The check rejects it, so the double booking never happens.

```bash
bun run lab plan-then-act --demo
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: rejected for this case.

**Fix if stuck:**
Ask: Which step can never be undone? Should it run before Maya checks?

### Step 7: EDGE: a plan that is too long

A typed plan of six steps is over our limit of five. A long plan is a sign the model is lost.

```bash
bun run lab plan-then-act --demo
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: rejected for this case.

**Fix if stuck:**
Ask: Which step can never be undone? Should it run before Maya checks?

### Step 8: EDGE: the first step finds nothing

Monday has no free slot. Booking a room anyway would be a guess, so the run stops.

```bash
bun run lab plan-then-act --question "Prep me for Monday's board meeting." --approve
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: stopped for this case.

**Fix if stuck:**
Ask: Which step can never be undone? Should it run before Maya checks?

### Step 9: Run every case at once

```bash
bun run lab plan-then-act --demo
```

**Expect:** every case above runs one after another, and each one prints its result.

**Fix if stuck:**
Ask: Which step can never be undone? Should it run before Maya checks?

### Step 10: Run the promise test

A plan is checked before it runs. A risky step needs Maya. A failed step stops the rest.

```bash
bun test tests/promises/17.test.ts
```

**Expect:** the test passes.

**Fix if stuck:** If the test fails, the code does not do what the test expects. Read the failing line, then undo your last change.

To see the test do its job, break the rule in PART 1 on purpose. The test must fail. Then undo it.

**Stuck points.**

**Correct run:** Check the whole plan before any step runs. A risky step waits for a person, and a failed step stops the rest.

**Common wrong turn:** Picking one step at a time. The bot forgets what it did and books the room twice.

| What you see | What it means | Fix |
| --- | --- | --- |
| The demo prints outcome: ran-unchecked on the NAIVE case | The bot ran with no plan and no check | Write the plan first, and check it before step one |
| The demo prints outcome: needs-approval on the booking plan | The step cannot be undone, so Maya decides | Approve the plan, or stop it |
| The plan stops at one step | A failed step stops the rest | This is correct. Fix that step, then run again |

## 4. Code Pointer

Open `labs/17-plan-then-act.ts`. Read the code from the top. The file has only the code for the lesson.

The promise test is `tests/promises/17.test.ts`.

The code that draws the screen is in `show/`. You can skip it.

## 5. Self-Check

**Question:** Which step can never be undone? Should it run before Maya checks?

**Answer:** Check the whole plan before any step runs. A risky step waits for a person, and a failed step stops the rest.

**Next:** [Reflect and fix](18-reflect-and-fix.md)
