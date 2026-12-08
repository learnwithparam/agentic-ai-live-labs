# Money caps

Each example reads one email with the Inbox Manager bot. The run cap is 1 cent and the day cap is 3 cents, so you see them hit. Change them with --run and --day, in whole cents. Also use --mail, --before (millicents spent today), --hops and --again.

## 1. Hook & Goal

**The problem:**

One email carries a 300 page PDF, and a stuck bot reads it again and again. A count of tokens does not stop a company bill.

**Your goal:**
Run every case below and match each result. Then you can explain this idea. Cap cost, time and handoffs, so a run cannot run away.

## 2. Picture & Mental Model

```mermaid
flowchart LR
  A["Each model call"] --> B["Add its cost"]
  B --> C{"Over the cap?"}
  C -->|"No"| D["Call again"]
  C -->|"Yes"| E["Stop the run"]
```

> **Shows:** the story of "Money caps" in one picture.

**In production.**

Price the worst case before each call. Refuse any call that would pass the run cap or the day cap. Keep the ledger in a shared database, and tell Maya when a cap is hit.

![Send every model call through one gateway.](../images/canvas/ai-gateway.svg)

> **Shows:** Send every model call through one gateway.

Step through [Send every model call through one gateway](https://canvas.learnwithparam.com/case.html#hcp/23) one part at a time.

![Stop every run inside clear limits.](../images/canvas/run-limits.svg)

> **Shows:** Stop every run inside clear limits.

Step through [Stop every run inside clear limits](https://canvas.learnwithparam.com/case.html#teammates/5) one part at a time.

**New words.** Each word has one meaning in every lab.

| Word | Meaning |
| --- | --- |
| budget | The most we allow ourselves to spend, in tokens, money, steps or time. |
| millicent | A thousandth of a cent. Using it keeps every amount a whole number. |
| cap | A hard limit we set, such as the money one run may spend. |
| worst case | The most one call can cost, if the model uses its longest answer. |
| hop | One step where work passes from one bot or agent to another. |

## 3. Hands-On Steps

Copy each command into your terminal. Run `bun run lab budgets` with nothing else to pick an example from a menu.

Step 1 shows the simple way that fails. Read what goes wrong, then read the rest.

### Step 1: NAIVE: no money cap

Maya got a 300 page PDF from Acme. The bot is stuck and opens it again and again. Our code does not count money. The demo cuts it at 200 rounds, and the bill is huge.

```bash
bun run lab budgets --question "Read the Acme report and note what it says" --mail mail-report --model stuck --naive
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: never-stopped for this case.

**Fix if stuck:**
Add a run cap and a day cap, checked before each call.

### Step 2: A normal email

Sam asks to move a call. Two rounds, a fraction of a cent. No cap is touched.

```bash
bun run lab budgets --question "Note Sam's request about Thursday" --mail mail-meeting
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: answered for this case.

**Fix if stuck:**
Ask: What is the most this call can cost, and which cap does it meet?

### Step 3: A stuck bot and a run cap

Each round sends the whole chat again, so each round costs more. The run cap of 1 cent stops it before the call that would pass it.

```bash
bun run lab budgets --question "Write a one line note for the receipt" --mail mail-receipt --model stuck
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: run-cap for this case.

**Fix if stuck:**
Ask: What is the most this call can cost, and which cap does it meet?

### Step 4: EDGE: the 300 page PDF, worst case first

The bot is fine, but the PDF is 150000 tokens. The worst case of that call is over two dollars. The call is refused before it starts.

```bash
bun run lab budgets --question "Does the Acme report mention the logo?" --mail mail-report
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: run-cap for this case.

**Fix if stuck:**
Ask: What is the most this call can cost, and which cap does it meet?

### Step 5: EDGE: today's money is already used

Maya's bots spent 2800 millicents earlier today. The day cap is 3000. The worst case of the next call does not fit, so no call starts.

```bash
bun run lab budgets --question "Is the contract email signed?" --mail mail-contract --before 2800
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: day-cap for this case.

**Fix if stuck:**
Ask: What is the most this call can cost, and which cap does it meet?

### Step 6: EDGE: handed on too many times

This run is the third hand-over, and the cap is three hops. It is refused before any money is spent.

```bash
bun run lab budgets --question "Pass this invoice note to the Expense Manager" --mail mail-receipt --hops 3
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: hop-cap for this case.

**Fix if stuck:**
Ask: What is the most this call can cost, and which cap does it meet?

### Step 7: EDGE: many runs in one day

Each run is small. The ledger on disk adds them up. The day cap stops a later run.

```bash
bun run lab budgets --question "Sort the morning emails, one by one" --mail mail-spam --again 3 --day 1
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: day-cap for this case.

**Fix if stuck:**
Ask: What is the most this call can cost, and which cap does it meet?

### Step 8: Run every case at once

```bash
bun run lab budgets --demo
```

**Expect:** every case above runs one after another, and each one prints its result.

**Fix if stuck:**
Ask: What is the most this call can cost, and which cap does it meet?

### Step 9: Run the promise test

A call never starts if its worst case would pass a cap. What a call really cost is written to disk. A run with too many hops is refused.

```bash
bun test tests/promises/22.test.ts
```

**Expect:** the test passes.

**Fix if stuck:** If the test fails, the code does not do what the test expects. Read the failing line, then undo your last change.

To see the test do its job, break the rule in PART 1 on purpose. The test must fail. Then undo it.

**Stuck points.**

**Correct run:** Check the worst case before each call. Refuse a call that would pass the run cap or the day cap.

**Common wrong turn:** Counting tokens and calling that a budget. A count of tokens does not stop a money bill.

| What you see | What it means | Fix |
| --- | --- | --- |
| The demo prints outcome: never-stopped on the NAIVE case | No money cap, so a stuck bot rereads the PDF | Add a run cap and a day cap, checked before each call |
| A call is refused before any money is spent | Its worst case passed a cap | This is correct. Raise a cap only with a reason |
| A run is refused as too many hops | The hop limit was reached | Shorten the hand-overs, or raise the hop limit |

## 4. Code Pointer

Open `labs/22-budgets.ts`. Read the code from the top. The file has only the code for the lesson.

The promise test is `tests/promises/22.test.ts`.

The code that draws the screen is in `show/`. You can skip it.

## 5. Self-Check

**Question:** What is the most this call can cost, and which cap does it meet?

**Answer:** Check the worst case before each call. Refuse a call that would pass the run cap or the day cap.

**Next:** [Model routing and caching](23-model-routing.md)
