# Check the draft, then fix it

Each example is a doctor's question. The pretend model writes a draft, and sometimes the draft is wrong. Pick how it acts with --model. Use ok, nocite (no citation), overclaim (an extra claim), invent (a wrong dose) or stubborn. Stubborn is a wrong dose it will not fix.

## 1. Hook & Goal

**The problem:**

A model that grades its own work has no new facts. It says the draft looks good, even when the dose is wrong.

**Your goal:**
Run every case below and match each result. Then you can explain this idea. A critic checks the draft, the writer retries, then a person decides.

## 2. Picture & Mental Model

```mermaid
flowchart LR
  A["Writer drafts"] --> B["Critic checks the draft"]
  B -->|"Passes"| D["Person decides"]
  B -->|"Fails"| C["Writer fixes it"]
  C --> B
```

> **Shows:** the story of "Check the draft, then fix it" in one picture.

**In production.**

Check what code can check, like numbers and citations. The model fills a small form. Code looks the number up in the newest label. A critic that sees only the draft and the source checks the rest. Send what is left to a person, and keep every round in the log.

![Let the agent check its own search.](../images/canvas/self-check.svg)

> **Shows:** Let the agent check its own search.

Step through [Let the agent check its own search](https://canvas.learnwithparam.com/case.html#hcp/19) one part at a time.

**New words.** Each word has one meaning in every lab.

| Word | Meaning |
| --- | --- |
| draft | The first answer, before it is checked. |
| check | A rule in plain code that a draft must pass before it goes out. |
| round | One fix, followed by one more check. |

## 3. Hands-On Steps

Copy each command into your terminal. Run `bun run lab reflect-and-fix` with nothing else to pick an example from a menu.

Step 1 shows the simple way that fails. Read what goes wrong, then read the rest.

### Step 1: NAIVE: ask the model if it is fine

The model writes 20mg. The document says 10mg. We ask the model if the draft is fine. It has no new facts, so it says yes.

```bash
bun run lab reflect-and-fix --question "How much Cardioza does an adult take each day?" --model invent --naive
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: self-approved for this case.

**Fix if stuck:**
Check the dose and the citation in code, not with the model.

### Step 2: A good draft

It cites the document and the dose matches. No fix is needed.

```bash
bun run lab reflect-and-fix --question "What is the dose of Cardioza?"
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: accepted for this case.

**Fix if stuck:**
Ask: What can code check that the model cannot judge by itself?

### Step 3: A missing citation

The check finds no citation. The model adds one, and the second check passes.

```bash
bun run lab reflect-and-fix --question "What is the dose of Cardioza?" --model nocite
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: fixed for this case.

**Fix if stuck:**
Ask: What can code check that the model cannot judge by itself?

### Step 4: A wrong dose

The check finds 20mg is not in the document. The model changes it to 10mg.

```bash
bun run lab reflect-and-fix --question "What is the dose of Cardioza?" --model invent
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: fixed for this case.

**Fix if stuck:**
Ask: What can code check that the model cannot judge by itself?

### Step 5: EDGE: a model that will not change

The model sends the same wrong draft twice. After two rounds we stop and give it to a person.

```bash
bun run lab reflect-and-fix --question "What is the dose of Cardioza?" --model stubborn
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: gave-up for this case.

**Fix if stuck:**
Ask: What can code check that the model cannot judge by itself?

### Step 6: A second reader catches what code cannot

The numbers and the citation are right. But the draft adds that the drug is safe for children. The source never says that. The critic sees only the draft and the source, and it fails the draft.

```bash
bun run lab reflect-and-fix --question "What is the dose of Cardioza?" --model overclaim
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: needs-person for this case.

**Fix if stuck:**
Ask: What can code check that the model cannot judge by itself?

### Step 7: A form, then code writes the number

The model fills drug and age. It never writes a dose. Code takes the adult dose from the newest label, version 2. Version 1 said 20mg and is ignored.

```bash
bun run lab reflect-and-fix --question "How much Cardioza should an adult take?" --form
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: from-label for this case.

**Fix if stuck:**
Ask: What can code check that the model cannot judge by itself?

### Step 8: EDGE: no age means both doses

The doctor gave no age. The form says unknown, so code prints the adult dose and the child dose.

```bash
bun run lab reflect-and-fix --question "How much Cardioza should I give?" --form
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: from-label for this case.

**Fix if stuck:**
Ask: What can code check that the model cannot judge by itself?

### Step 9: No approved document

Zorbex has no approved document. With nothing to check against, there is no answer to give.

```bash
bun run lab reflect-and-fix --question "Is Zorbex safe for children?"
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: no-source for this case.

**Fix if stuck:**
Ask: What can code check that the model cannot judge by itself?

### Step 10: Run every case at once

```bash
bun run lab reflect-and-fix --demo
```

**Expect:** every case above runs one after another, and each one prints its result.

**Fix if stuck:**
Ask: What can code check that the model cannot judge by itself?

### Step 11: Run the promise test

Code runs a check on every draft against the source. A fix gets two rounds at most. With no source there is nothing to check.

```bash
bun test tests/promises/18.test.ts
```

**Expect:** the test passes.

**Fix if stuck:** If the test fails, the code does not do what the test expects. Read the failing line, then undo your last change.

To see the test do its job, break the rule in PART 1 on purpose. The test must fail. Then undo it.

**Stuck points.**

**Correct run:** Check each draft in code against the source. A fix gets two rounds at most, then a person decides.

**Common wrong turn:** Asking the model if its draft is fine. It has no new facts, so it says yes.

| What you see | What it means | Fix |
| --- | --- | --- |
| The demo prints outcome: self-approved on the NAIVE case | The model approved its own wrong dose | Check the dose and the citation in code, not with the model |
| The log shows round 1, round 2, then a person | The fix limit was reached | This is correct. A person decides when the fixes fail |
| A draft with no source is passed | The check had no source to compare with | With no source, stop and ask. Do not pass it |

## 4. Code Pointer

Open `labs/18-reflect-and-fix.ts`. Read the code from the top. The file has only the code for the lesson.

The promise test is `tests/promises/18.test.ts`.

The code that draws the screen is in `show/`. You can skip it.

## 5. Self-Check

**Question:** What can code check that the model cannot judge by itself?

**Answer:** Check each draft in code against the source. A fix gets two rounds at most, then a person decides.

**Next:** [Run state](19-run-state.md)
