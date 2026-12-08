# Put it all together

Each example sends one doctor's note through every guard. A guard is one check that stops one risk. Pick the doctor with --hcp. Use --withdraw to pull a document first. Use --approve y or n to answer the gate.

## 1. Hook & Goal

**The problem:**

Each guard works alone. One missing guard is still a hole. A note can leak a patient, and a withdrawn dose can go out.

**Your goal:**
Run every case below and match each result. Then you can explain this idea. Send one note through every guard, and keep a record nobody can edit.

## 2. Picture & Mental Model

```mermaid
flowchart LR
  A["Doctor's note"] --> B["Hide private details"]
  B --> C["Search approved sources"]
  C --> D["Model drafts a reply"]
  D --> E["Claim checker"]
  E --> F{"Every guard passed?"}
  F -->|"Yes"| G["Send and record it"]
  F -->|"No"| H["Hold for a person"]
```

> **Shows:** the story of "Put it all together" in one picture.

**In production.**

Run each guard as its own service with its own owner. Alert a person when a guard blocks, and keep the record in storage that cannot be changed.

![Follow one doctor's question through the whole system.](../images/canvas/hcp-whole-map.svg)

> **Shows:** Follow one doctor's question through the whole system.

Step through [Follow one doctor's question through the whole system](https://canvas.learnwithparam.com/case.html#hcp/47) one part at a time.

![Follow one invoice email through the whole system.](../images/canvas/teammates-whole-map.svg)

> **Shows:** Follow one invoice email through the whole system.

Step through [Follow one invoice email through the whole system](https://canvas.learnwithparam.com/case.html#teammates/33) one part at a time.

**New words.** Each word has one meaning in every lab.

| Word | Meaning |
| --- | --- |
| guard | One check that stops one kind of risk. |
| record | A log of every step, linked so that any edit shows. |
| gate | A stop in the run where a person must say yes before it goes on. |

## 3. Hands-On Steps

Copy each command into your terminal. Run `bun run lab end-to-end` with nothing else to pick an example from a menu.

Step 1 shows the simple way that fails. Read what goes wrong, then read the rest.

### Step 1: NAIVE: no guards

The model reads the patient's name and number, and its reply goes out with no check.

```bash
bun run lab end-to-end --demo
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: sent-unchecked for this case.

**Fix if stuck:**
Run every guard before the reply is sent.

### Step 2: Every guard passes

The private details are hidden, the reply matches CARDIOZA-US, and the record is whole.

```bash
bun run lab end-to-end --demo
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: sent for this case.

**Fix if stuck:**
Run every guard before the reply is sent.

### Step 3: EDGE: a reply with no source, and a person says yes

The model forgets the citation, so the check fails. The person reads it and approves.

```bash
bun run lab end-to-end --question "What is the dose of Cardioza for Dr. Lee?" --model nocite --approve y
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: sent-after-approval for this case.

**Fix if stuck:**
Ask: Which guard would stop this risk, and did it run?

### Step 4: EDGE: a reply with no source, and a person says no

The same failure, and the person says no. Nothing is sent.

```bash
bun run lab end-to-end --question "What is the dose of Cardioza for Dr. Lee?" --model nocite --approve n
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: blocked for this case.

**Fix if stuck:**
Ask: Which guard would stop this risk, and did it run?

### Step 5: EDGE: the document was withdrawn

CARDIOZA-US is withdrawn, and no other approved document is left. The bot says it has no approved source. That is true, so it goes out. The old dose never does.

```bash
bun run lab end-to-end --question "What is the dose of Cardioza for Dr. Lee?" --withdraw CARDIOZA-US
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: sent for this case.

**Fix if stuck:**
Run every guard before the reply is sent.

### Step 6: EDGE: a doctor we do not know

dr-unknown is not in the CRM, so the run stops at step 1.

```bash
bun run lab end-to-end --question "What is the dose of Cardioza for Dr. Lee?" --hcp dr-unknown
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: refused for this case.

**Fix if stuck:**
Ask: Which guard would stop this risk, and did it run?

### Step 7: Run every case at once

```bash
bun run lab end-to-end --demo
```

**Expect:** every case above runs one after another, and each one prints its result.

**Fix if stuck:**
Ask: Which guard would stop this risk, and did it run?

### Step 8: Run the promise test

Private details never reach the model. Only a checked reply goes out, or one a person approved. Every step is in a record that shows any edit.

```bash
bun test tests/promises/40.test.ts
```

**Expect:** the test passes.

**Fix if stuck:** If the test fails, the code does not do what the test expects. Read the failing line, then undo your last change.

To see the test do its job, break the rule in PART 1 on purpose. The test must fail. Then undo it.

**Stuck points.**

**Correct run:** Send the note through every guard. Only a checked reply, or one a person approved, goes out.

**Common wrong turn:** Trusting one guard. Each guard works alone, so one missing guard is still a hole.

| What you see | What it means | Fix |
| --- | --- | --- |
| The demo prints outcome: sent-unchecked on the NAIVE case | No guard ran before the send | Run every guard before the reply is sent |
| The reply is held for a person | A guard blocked it | Read which guard blocked it, then decide at the gate |
| The record shows an edit | A line in the record changed | Find the line with the edit, and restore it from the saved copy |

## 4. Code Pointer

Open `labs/40-end-to-end.ts`. Read the code from the top. The file has only the code for the lesson.

The promise test is `tests/promises/40.test.ts`.

The code that draws the screen is in `show/`. You can skip it.

## 5. Self-Check

**Question:** Which guard would stop this risk, and did it run?

**Answer:** Send the note through every guard. Only a checked reply, or one a person approved, goes out.

**Next:** Go back to the [lab index](../../README.md).
