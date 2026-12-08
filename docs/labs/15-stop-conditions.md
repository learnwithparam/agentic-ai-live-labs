# When the loop must stop

The Coding Agent tries to fix the failing coupon test from build 2. One trip round the loop is a step. It allows 6 steps, 1 call made twice, 120 seconds and 6 cents. Change them with --steps, --repeats, --seconds and --cents. Try --model stuck to repeat one edit, or --model wanders to try new edits.

## 1. Hook & Goal

**The problem:**

A model that is stuck makes the same edit again and again. It never says it is done, and every round costs more than the last.

**Your goal:**
Run every case below and match each result. Then you can explain this idea. End a loop with a step cap, a done check and stuck-call detection.

## 2. Picture & Mental Model

```mermaid
flowchart LR
  A["Coding Agent: one more round"] --> B{"Tests pass and done?"}
  B -->|"Yes"| Z["Stop: answered"]
  B -->|"No"| C{"Step, time or money cap hit?"}
  C -->|"Yes"| Y["Stop: print the reason"]
  C -->|"No"| D{"Same call as before?"}
  D -->|"Yes"| Y
  D -->|"No"| A
```

> **Shows:** the story of "When the loop must stop" in one picture.

**In production.**

Set the limits for each task. Alert when a run hits one. Show the stop reason to the person.

![Stop every run inside clear limits.](../images/canvas/run-limits.svg)

> **Shows:** Stop every run inside clear limits.

Step through [Stop every run inside clear limits](https://canvas.learnwithparam.com/case.html#teammates/5) one part at a time.

**New words.** Each word has one meaning in every lab.

| Word | Meaning |
| --- | --- |
| step | One trip round the loop: the model acts, then the code reacts. |
| cap | A hard limit we set, such as the money one run may spend. |

## 3. Hands-On Steps

Copy each command into your terminal. Run `bun run lab stop-conditions` with nothing else to pick an example from a menu.

Step 1 shows the simple way that fails. Read what goes wrong, then read the rest.

### Step 1: NAIVE: trust the model to stop

The model makes the same edit again and again. With no limit of our own, the loop never ends. The demo cuts it at 200 rounds.

```bash
bun run lab stop-conditions --question "Fix the failing coupon test" --model stuck --naive
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: never-stopped for this case.

**Fix if stuck:**
Set a step limit, a same-call limit, a time cap and a money cap.

### Step 2: A model that fixes it

One edit, one test run, then an answer. The normal case. No limit is touched.

```bash
bun run lab stop-conditions --question "Fix the failing coupon test"
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: answered for this case.

**Fix if stuck:**
Ask: Which limit would stop this loop, and when?

### Step 3: The same edit twice

The model sends the edit it already tried. Nothing changed, so a second try is a waste. The loop stops it and prints why.

```bash
bun run lab stop-conditions --question "Fix the failing coupon test" --model stuck
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: same-call for this case.

**Fix if stuck:**
Ask: Which limit would stop this loop, and when?

### Step 4: A model that wanders

New edits each time, so it is not a repeat. The step limit ends it.

```bash
bun run lab stop-conditions --question "Fix the failing coupon test" --model wanders --seconds 9999
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: max-steps for this case.

**Fix if stuck:**
Ask: Which limit would stop this loop, and when?

### Step 5: A slow test run

Each test run takes 45 seconds. A model that tries new edits and runs the tests each time uses up the time cap.

```bash
bun run lab stop-conditions --question "Fix the failing coupon test" --model wanders --steps 12 --seconds 90 --cents 50
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: out-of-time for this case.

**Fix if stuck:**
Ask: Which limit would stop this loop, and when?

### Step 6: A small money cap

Every round sends the whole chat again. A cap of 1 cent is gone by the third round.

```bash
bun run lab stop-conditions --question "Fix the failing coupon test" --cents 1
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: out-of-money for this case.

**Fix if stuck:**
Ask: Which limit would stop this loop, and when?

### Step 7: Two rounds only

We allow two rounds. The model needs three, so we stop it, even though it was close to an answer.

```bash
bun run lab stop-conditions --question "Fix the failing coupon test" --steps 2
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: max-steps for this case.

**Fix if stuck:**
Ask: Which limit would stop this loop, and when?

### Step 8: A fair retry

A test can fail by chance, so a retry can be fair. Here the repeat limit is raised to 9, and the step limit ends the run instead.

```bash
bun run lab stop-conditions --question "Fix the failing coupon test" --model stuck --repeats 9 --steps 3
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: max-steps for this case.

**Fix if stuck:**
Ask: Which limit would stop this loop, and when?

### Step 9: Run every case at once

```bash
bun run lab stop-conditions --demo
```

**Expect:** every case above runs one after another, and each one prints its result.

**Fix if stuck:**
Ask: Which limit would stop this loop, and when?

### Step 10: Run the promise test

A run always stops within its steps, its time and its money, and says why it stopped. The same call twice stops it.

```bash
bun test tests/promises/15.test.ts
```

**Expect:** the test passes.

**Fix if stuck:** If the test fails, the code does not do what the test expects. Read the failing line, then undo your last change.

To see the test do its job, break the rule in PART 1 on purpose. The test must fail. Then undo it.

**Stuck points.**

**Correct run:** Stop at the first limit reached, whether steps, a repeat, time or money. The run says why it stopped.

**Common wrong turn:** Trusting the model to stop. A stuck model makes the same edit again and again and never says it is done.

| What you see | What it means | Fix |
| --- | --- | --- |
| The demo prints outcome: never-stopped on the NAIVE case | No limit of our own was set | Set a step limit, a same-call limit, a time cap and a money cap |
| The run prints a stop reason | A limit was hit before the answer | Read the reason. Raise a limit only if the task needs it |
| The run stops with same-call after one edit | The model sent the same edit twice | Good. If a retry can be fair, such as a flaky test, raise --repeats |

## 4. Code Pointer

Open `labs/15-stop-conditions.ts`. Read the code from the top. The file has only the code for the lesson.

The promise test is `tests/promises/15.test.ts`.

The code that draws the screen is in `show/`. You can skip it.

## 5. Self-Check

**Question:** Which limit would stop this loop, and when?

**Answer:** Stop at the first limit reached, whether steps, a repeat, time or money. The run says why it stopped.

**Next:** [Error feedback and retries](16-error-feedback.md)
