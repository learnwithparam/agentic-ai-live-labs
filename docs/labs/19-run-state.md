# Run state

Each example is a night of screening for the Talent Scout bot. It saves a run record to disk after every try. Afterwards we read the record back, the way a restart or a person would.

## 1. Hook & Goal

**The problem:**

Progress kept in memory is gone when the program restarts. The bot would screen every applicant again. Nobody can say what the run was doing, or if it is still alive.

**Your goal:**
Run every case below and match each result. Then you can explain this idea. Keep a run record, so you can say what an agent is doing.

## 2. Picture & Mental Model

```mermaid
flowchart LR
  A["Screening starts: open the record"] --> B["Each applicant saved to disk"]
  B --> C["All done"]
  B -->|"Two fails on one applicant"| E["Stop and ask a person"]
  B -->|"Program restarts"| R["Read the record, skip done ones"]
  B -->|"No news for too long"| D["Flag: stalled"]
```

> **Shows:** the story of "Run state" in one picture.

**In production.**

Keep run records in a database, show them on a board, and alert on a stalled run.

![Keep the review waiting when the server restarts.](../images/canvas/durable-review.svg)

> **Shows:** Keep the review waiting when the server restarts.

Step through [Keep the review waiting when the server restarts](https://canvas.learnwithparam.com/case.html#hcp/33) one part at a time.

![Resume a long job after a crash.](../images/canvas/resume.svg)

> **Shows:** Resume a long job after a crash.

Step through [Resume a long job after a crash](https://canvas.learnwithparam.com/case.html#teammates/8) one part at a time.

**New words.** Each word has one meaning in every lab.

| Word | Meaning |
| --- | --- |
| run | One job from its start to its end. |
| run record | A file that saves the run's id, its status and one line for each applicant. |
| stalled | Still marked as running, but no step has finished for too long. |

## 3. Hands-On Steps

Copy each command into your terminal. Run `bun run lab run-state` with nothing else to pick an example from a menu.

Step 1 is the naive way. Read what goes wrong, then read the rest.

### Step 1: NAIVE: progress in memory

The program dies after twelve applicants. The restart knows nothing, so it screens those twelve again.

```bash
bun run lab run-state --demo
```

**Expect:** the demo prints outcome: starts-over.

**Fix if stuck:**
Save the record to disk after each try.

### Step 2: A run that works

Thirty applicants, no trouble. The record on disk says done.

```bash
bun run lab run-state --question "Score the first 30 applicants today." --from 1 --count 30
```

**Expect:** the demo prints outcome: done.

**Fix if stuck:**
Ask: What could a restarted program read to know where it stopped?

### Step 3: A restart in the middle

The program dies after twelve applicants. The restart reads the record, skips them, and screens only the other eighteen.

```bash
bun run lab run-state --question "Screen thirty applicants, and the laptop sleeps." --from 1 --count 30 --crash 12
```

**Expect:** the demo prints outcome: resumed.

**Fix if stuck:**
Ask: What could a restarted program read to know where it stopped?

### Step 4: A busy service

The CV service is busy for applicant 77. The bot tries again, the second try works, and the record says two tries.

```bash
bun run lab run-state --question "Screen applicants 71 to 80." --from 71 --count 10
```

**Expect:** the demo prints outcome: recovered.

**Fix if stuck:**
Ask: What could a restarted program read to know where it stopped?

### Step 5: Two fails on one applicant

The CV file of applicant 40 is empty. Two tries fail, so a third would too. The run stops and asks a person.

```bash
bun run lab run-state --question "Screen all 120 applicants tonight." --from 1 --count 120
```

**Expect:** the demo prints outcome: needs-person.

**Fix if stuck:**
This is correct. Fix that CV, then run again.

### Step 6: EDGE: a run that went quiet

A run saved one applicant, then its program died. The record still says running. Ten minutes of silence means stalled.

```bash
bun run lab run-state --question "Is the overnight screening still going?" --stalled
```

**Expect:** the demo prints outcome: stalled.

**Fix if stuck:**
Ask: What could a restarted program read to know where it stopped?

### Step 7: EDGE: a run that never existed

Asking about an id we never saved gives a clear answer, not a crash.

```bash
bun run lab run-state --question "What is run R-nothing doing?" --ask --run R-nothing
```

**Expect:** the demo prints outcome: unknown.

**Fix if stuck:**
Ask: What could a restarted program read to know where it stopped?

### Step 8: Run every case at once

```bash
bun run lab run-state --demo
```

**Expect:** every case above runs in turn, and each one prints its outcome.

**Fix if stuck:**
Ask: What could a restarted program read to know where it stopped?

### Step 9: Run the promise test

Every run has a record from its first step. The record is saved after every try. A restart picks up where it stopped. Two fails on one applicant stop the run. A quiet run is called stalled.

```bash
bun test tests/promises/19.test.ts
```

**Expect:** the test passes.

**Fix if stuck:** If it fails, the promise no longer holds. Read the failing line, then undo your last change.

To see the test do its job, break the rule in PART 1 on purpose. The test must fail. Then undo it.

**Stuck points.**

**Correct run:** Save one entry per applicant after every try. A restart reads the record and skips the done ones.

**Common wrong turn:** Keeping progress in memory. A restart screens every applicant again.

| What you see | What it means | Fix |
| --- | --- | --- |
| The demo prints outcome: starts-over on the NAIVE case | Progress was only in memory | Save the record to disk after each try |
| The run shows as stalled | No try finished for too long | Check the applicant that is waiting, and restart it |
| The demo prints outcome: needs-person on the full run | One applicant failed twice, so the run stopped | This is correct. Fix that CV, then run again |

## 4. Code Pointer

Open `labs/19-run-state.ts`. Read the code from the top. It holds only the lesson.

The promise test is `tests/promises/19.test.ts`.

The screen output is in `show/`. You do not need it to learn.

## 5. Self-Check

**Question:** What could a restarted program read to know where it stopped?

**Answer:** Save one entry per applicant after every try. A restart reads the record and skips the done ones.

**Next:** [When tools fail](20-tool-failures.md)
