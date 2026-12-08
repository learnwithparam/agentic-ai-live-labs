# The context budget

Each example preps a renewal for Acme Dental. The file holds mail, call notes and a contract. Use --window to change the size of the context window. Use --naive to put it all in. The answer must name the price limit in clause 7.

## 1. Hook & Goal

**The problem:**

Every turn sends the whole prompt again, so the bill grows. A long prompt also hides its middle. The key clause sits in the middle, and the bot says there is no limit.

**Your goal:**
Run every case below and match each result. Then you can explain this idea. Fit the prompt in the window by counting and ordering what goes in.

## 2. Picture & Mental Model

```mermaid
flowchart LR
  A["Big result: mail, calls, contract"] --> B["Save in full on disk"]
  B --> C["One-line receipt in the prompt"]
  C --> D{"Over 40 percent of the window?"}
  D -->|"Yes"| E["Fold old phases into notes"]
  D -->|"No"| F["Keep going"]
  E --> G["Read back only the file the question needs"]
  F --> G
```

> **Shows:** the story of "The context budget" in one picture.

**In production.**

Count tokens in your own code, not in the model. Save every big result to disk and keep a receipt in the prompt. Fold old phases into notes at 40 percent.

![Limit what the model reads each turn.](../images/canvas/context-budget.svg)

> **Shows:** Limit what the model reads each turn.

Step through [Limit what the model reads each turn](https://canvas.learnwithparam.com/case.html#teammates/14) one part at a time.

**New words.** Each word has one meaning in every lab.

| Word | Meaning |
| --- | --- |
| context window | The most text a model can read at one time, counted in tokens. |
| model token | A small piece of text that a model counts. Often part of a word. |
| compaction | Folding old work into short notes when the prompt fills up. The full text stays on disk. |
| receipt | A one-line stand-in for a big tool result. The full result is saved on disk. |

## 3. Hands-On Steps

Copy each command into your terminal. Run `bun run lab context-budget` with nothing else to pick an example from a menu.

Step 1 shows the simple way that fails. Read what goes wrong, then read the rest.

### Step 1: NAIVE: put the whole file in

Three years of mail, the notes and the contract all go in. Clause 7 lands in the middle. The model says there is no limit.

```bash
bun run lab context-budget --question "How much can we raise Acme's price at renewal?" --naive
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: clause-lost for this case.

**Fix if stuck:**
Save big results to disk and read back only the file the question needs.

### Step 2: A roomy window

The mail becomes a receipt. The calls and the contract fit, so nothing is folded. The clause is read back.

```bash
bun run lab context-budget --question "Maya calls Sam tomorrow. What is the price limit?" --window 6000
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: answered for this case.

**Fix if stuck:**
Ask: Where is the full contract? Our code can read it back from disk.

### Step 3: A tight window

Old phases fold into one-line notes. The full contract is still on disk. The question needs it, so it is read back.

```bash
bun run lab context-budget --question "Is there a cap on the renewal price?" --window 2000
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: compacted for this case.

**Fix if stuck:**
Ask: Where is the full contract? Our code can read it back from disk.

### Step 4: A different question: the last call

This question needs the call notes, not the contract. Our code reads back the notes and leaves the contract on disk.

```bash
bun run lab context-budget --question "What did Maya promise Sam on the last call?" --window 6000
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: answered for this case.

**Fix if stuck:**
Ask: Where is the full contract? Our code can read it back from disk.

### Step 5: A very tight window

Almost everything folds. The contract is read back whole, and it is the only text that must fit.

```bash
bun run lab context-budget --question "What does clause 7 say about the price?" --window 1200
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: compacted for this case.

**Fix if stuck:**
Ask: Where is the full contract? Our code can read it back from disk.

### Step 6: EDGE: the window is too small

The contract alone is bigger than 500 tokens. We say so. We never send a prompt that does not fit.

```bash
bun run lab context-budget --question "What does clause 7 say about the price?" --window 500
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: too-small for this case.

**Fix if stuck:**
Raise the window, or read back less. Never send a prompt that does not fit.

### Step 7: Run every case at once

```bash
bun run lab context-budget --demo
```

**Expect:** every case above runs one after another, and each one prints its result.

**Fix if stuck:**
Ask: Where is the full contract? Our code can read it back from disk.

### Step 8: Run the promise test

Our code counts model tokens. A big result becomes a receipt. Compaction folds old phases into notes at 40 percent. The key clause is read back from disk.

```bash
bun test tests/promises/10.test.ts
```

**Expect:** the test passes.

**Fix if stuck:** If the test fails, the code does not do what the test expects. Read the failing line, then undo your last change.

To see the test do its job, break the rule in PART 1 on purpose. The test must fail. Then undo it.

**Stuck points.**

**Correct run:** Count tokens in our code and shrink big results to a receipt. Fold old phases into notes and read back only what is needed.

**Common wrong turn:** Putting the whole file in. The bill grows on every turn, and the model misses the clause in the middle.

| What you see | What it means | Fix |
| --- | --- | --- |
| The demo prints outcome: clause-lost on the NAIVE case | The key clause sits in the middle of a long prompt | Save big results to disk and read back only the file the question needs |
| The demo prints outcome: too-small | The prompt needs more than the window holds | Raise the window, or read back less. Never send a prompt that does not fit |
| The bill is high but the answer is right | Old phases were never folded | Fold the oldest phases into notes at 40 percent of the window |

## 4. Code Pointer

Open `labs/10-context-budget.ts`. Read the code from the top. The file has only the code for the lesson.

The promise test is `tests/promises/10.test.ts`.

The code that draws the screen is in `show/`. You can skip it.

## 5. Self-Check

**Question:** Where is the full contract? Our code can read it back from disk.

**Answer:** Count tokens in our code and shrink big results to a receipt. Fold old phases into notes and read back only what is needed.

**Next:** [Trimming long history](11-history-trimming.md)
