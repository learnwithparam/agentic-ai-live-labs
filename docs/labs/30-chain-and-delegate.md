# Chains and delegation

Each example files receipts for Juniper Studio. The lead hands each receipt to a worker, and each step in the chain feeds the next one. Pick receipts with --receipts. Add --open true for a lead that plans its own workers.

## 1. Hook & Goal

**The problem:**

One long prompt matches, labels and files at once. It grabs the first bank line, so the books fill with wrong entries that look right.

**Your goal:**
Run every case below and match each result. Then you can explain this idea. Split a big job into a chain, or give parts to workers.

## 2. Picture & Mental Model

```mermaid
flowchart LR
  A["Receipt"] --> B["Match a bank line"]
  B -->|"No match"| P["A person looks"]
  B -->|"Match"| C["Pick a label"]
  C --> D["File it"]
  A -->|"hand each receipt to"| W["Worker"]
  W --> B
```

> **Shows:** the story of "Chains and delegation" in one picture.

**In production.**

Run the same chain for every receipt, and hand each to its own worker. Never guess a match. Send what does not fit to Maya, with the reason. Cap how many workers an open ended lead can start.

![Hand work over using the asker's access.](../images/canvas/handoff.svg)

> **Shows:** Hand work over using the asker's access.

Step through [Hand work over using the asker's access](https://canvas.learnwithparam.com/case.html#teammates/26) one part at a time.

**New words.** Each word has one meaning in every lab.

| Word | Meaning |
| --- | --- |
| chain | Steps where each result feeds the next step. |
| delegate | Hand one part of a job to a worker, and wait for its result. |
| lead | The agent that splits the job and gathers the results. |
| worker | A program or agent that does one small part of a job. |

## 3. Hands-On Steps

Copy each command into your terminal. Run `bun run lab chain-and-delegate` with nothing else to pick an example from a menu.

Step 1 shows the simple way that fails. Read what goes wrong, then read the rest.

### Step 1: NAIVE: one long prompt

One prompt must match, label and file all the April receipts. It grabs the first bank line each time. Two entries are wrong, and the euro lunch is filed anyway.

```bash
bun run lab chain-and-delegate --question "File all the April receipts" --naive
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: wrong-filing for this case.

**Fix if stuck:**
Give each receipt a worker with a fixed chain.

### Step 2: Three receipts, three chains

The font licence and the cloud bill match and are filed. The Acme lunch is in euros. The bank line is in dollars. So it goes to a person.

```bash
bun run lab chain-and-delegate --question "Match the April receipts to the bank and file them"
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: partial for this case.

**Fix if stuck:**
Ask: Which bank line holds this receipt's money, and does the label exist in the books?

### Step 3: One receipt

One worker matches the font licence to bank-1 and files it as software.

```bash
bun run lab chain-and-delegate --question "File the font licence from the email" --receipts receipt-fontshop
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: all-filed for this case.

**Fix if stuck:**
Ask: Which bank line holds this receipt's money, and does the label exist in the books?

### Step 4: EDGE: nothing matches

The Acme lunch has no bank line in euros. The worker will not guess. It hands the receipt to Maya.

```bash
bun run lab chain-and-delegate --question "Where did the Acme client lunch go in the bank?" --receipts receipt-lunch
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: to-a-person for this case.

**Fix if stuck:**
Maya decides. Never let the worker guess.

### Step 5: EDGE: a label the books do not use

The model calls the font licence gadgets. The books have no such label, so the worker holds it.

```bash
bun run lab chain-and-delegate --question "Label the font licence for the books" --receipts receipt-fontshop --model invent
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: to-a-person for this case.

**Fix if stuck:**
Maya decides. Never let the worker guess.

### Step 6: An open ended lead

This lead plans its own workers. It asks for match, categorize and file, which is three. That fits the cap.

```bash
bun run lab chain-and-delegate --question "Plan the filing for the cloud bill" --receipts receipt-cloud --open
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: all-filed for this case.

**Fix if stuck:**
Ask: Which bank line holds this receipt's money, and does the label exist in the books?

### Step 7: EDGE: a plan with too many workers

The lead plans six workers and repeats the same ones. The cap is three, so the code refuses the plan.

```bash
bun run lab chain-and-delegate --question "Plan the filing for the cloud bill, with checks" --receipts receipt-cloud --open --model wanders
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: capped for this case.

**Fix if stuck:**
Cap the workers in code, and fix the plan.

### Step 8: Run every case at once

```bash
bun run lab chain-and-delegate --demo
```

**Expect:** every case above runs one after another, and each one prints its result.

**Fix if stuck:**
Ask: Which bank line holds this receipt's money, and does the label exist in the books?

### Step 9: Run the promise test

Each receipt is matched to a real bank line and given a label the books use. One that does not match is held for a person. The other receipts still go. A lead that plans its own workers is capped at three.

```bash
bun test tests/promises/30.test.ts
```

**Expect:** the test passes.

**Fix if stuck:** If the test fails, the code does not do what the test expects. Read the failing line, then undo your last change.

To see the test do its job, break the rule in PART 1 on purpose. The test must fail. Then undo it.

**Stuck points.**

**Correct run:** Hand each receipt to a worker that matches, labels and files it in order. A receipt that does not match goes to a person.

**Common wrong turn:** One long prompt for every step. It grabs the first bank line, and the books fill with wrong entries.

| What you see | What it means | Fix |
| --- | --- | --- |
| The demo prints outcome: wrong-filing on the NAIVE case | One long prompt did every step | Give each receipt a worker with a fixed chain |
| A receipt prints outcome: to-a-person | No bank line fits it, or the label is not in the books | Maya decides. Never let the worker guess |
| A plan prints outcome: capped | An open ended lead asked for more than three workers | Cap the workers in code, and fix the plan |

## 4. Code Pointer

Open `labs/30-chain-and-delegate.ts`. Read the code from the top. The file has only the code for the lesson.

The promise test is `tests/promises/30.test.ts`.

The code that draws the screen is in `show/`. You can skip it.

## 5. Self-Check

**Question:** Which bank line holds this receipt's money, and does the label exist in the books?

**Answer:** Hand each receipt to a worker that matches, labels and files it in order. A receipt that does not match goes to a person.

**Next:** [Parallel workers](31-parallel-workers.md)
