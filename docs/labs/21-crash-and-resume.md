# Crash and resume

Each example sends a follow-up to 40 quiet leads. Some send a SIGKILL at lead 17, which stops the program at once. Pick one with --scenario: naive, clean, resume, between or done. Each finished step is written in the ledger.

## 1. Hook & Goal

**The problem:**

A kill in the middle of a job loses work or does it twice. Start again from the top, and the first 17 leads get the same email twice.

**Your goal:**
Run every case below and match each result. Then you can explain this idea. Replay after a kill without doing any work twice.

## 2. Picture & Mental Model

```mermaid
flowchart LR
  A["Job: 40 follow-up emails"] --> B["Send one email"]
  B --> C["Write it in the ledger"]
  C -->|"crash here"| D["Restart"]
  D --> E["Read the ledger"]
  E --> F["Skip what was sent"]
  F --> G["Finish the rest"]
```

> **Shows:** the story of "Crash and resume" in one picture.

**In production.**

A real agent saves its progress after every step, in a database. Then any worker can pick the job up again. Ask your email service to honour the idempotency key. Then a crash between our two writes is still safe.

![Resume a long job after a crash.](../images/canvas/resume.svg)

> **Shows:** Resume a long job after a crash.

Step through [Resume a long job after a crash](https://canvas.learnwithparam.com/case.html#teammates/8) one part at a time.

**New words.** Each word has one meaning in every lab.

| Word | Meaning |
| --- | --- |
| ledger | A file on disk that lists each step already finished. |
| idempotency key | A unique name for one action, so it happens once, even if asked twice. |
| resume | Start again from the ledger and carry on, not from the beginning. |
| SIGKILL | A signal that stops a program at once. The program cannot catch it or clean up. |

## 3. Hands-On Steps

Copy each command into your terminal. Run `bun run lab crash-and-resume` with nothing else to pick an example from a menu.

Step 1 shows the simple way that fails. Read what goes wrong, then read the rest.

### Step 1: NAIVE: start over after a kill

The program dies after it emails lead 17. The restart begins at the top. The first 17 leads get a second email.

```bash
bun run lab crash-and-resume --question "Send a follow-up to the 40 quiet leads" --scenario naive
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: duplicates for this case.

**Fix if stuck:**
Read the ledger before each send.

### Step 2: No crash

All 40 leads get one email, and the ledger lists all 40.

```bash
bun run lab crash-and-resume --question "Send a follow-up to the 40 quiet leads" --scenario clean
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: ok for this case.

**Fix if stuck:**
Ask: Where does the program record what it already did?

### Step 3: A kill, then a restart

The program dies after the ledger holds lead 17. The restart skips 17 leads and emails the other 23.

```bash
bun run lab crash-and-resume --question "Send a follow-up to the 40 quiet leads" --scenario resume
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: ok for this case.

**Fix if stuck:**
Ask: Where does the program record what it already did?

### Step 4: EDGE: a kill between the send and the ledger

The email went out but the ledger line was not written. The restart tries lead 17 again, and the outbox refuses the key.

```bash
bun run lab crash-and-resume --question "Send a follow-up to the 40 quiet leads" --scenario between
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: ok for this case.

**Fix if stuck:**
Ask: Where does the program record what it already did?

### Step 5: EDGE: run a finished job again

Every lead is in the ledger. The second run does nothing at all.

```bash
bun run lab crash-and-resume --question "Send a follow-up to the 40 quiet leads" --scenario done
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: ok for this case.

**Fix if stuck:**
Ask: Where does the program record what it already did?

### Step 6: Run every case at once

```bash
bun run lab crash-and-resume --demo
```

**Expect:** every case above runs one after another, and each one prints its result.

**Fix if stuck:**
Ask: Where does the program record what it already did?

### Step 7: Run the promise test

After a kill and a restart, every lead has exactly one email. A step in the ledger is never done again. An idempotency key stops a send from happening twice.

```bash
bun test tests/promises/21.test.ts
```

**Expect:** the test passes.

**Fix if stuck:** If the test fails, the code does not do what the test expects. Read the failing line, then undo your last change.

To see the test do its job, break the rule in PART 1 on purpose. The test must fail. Then undo it.

**Stuck points.**

**Correct run:** Record each finished step in the ledger. After a kill, restart from the ledger and skip what was sent.

**Common wrong turn:** Starting again from the top. The first leads get the same email twice.

| What you see | What it means | Fix |
| --- | --- | --- |
| The demo prints outcome: duplicates on the NAIVE case | Leads got the email twice after a restart | Read the ledger before each send |
| A send carries an idempotency key | The key stops the same send twice | Keep each key, and never change it |
| The job finishes but sends again | The ledger line was not written | Write the ledger line right after each send |

## 4. Code Pointer

Open `labs/21-crash-and-resume.ts`. Read the code from the top. The file has only the code for the lesson.

The promise test is `tests/promises/21.test.ts`.

The code that draws the screen is in `show/`. You can skip it.

## 5. Self-Check

**Question:** Where does the program record what it already did?

**Answer:** Record each finished step in the ledger. After a kill, restart from the ledger and skip what was sent.

**Next:** [Budgets](22-budgets.md)
