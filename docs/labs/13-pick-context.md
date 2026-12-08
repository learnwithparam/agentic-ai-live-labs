# Picking what goes in

Each example is a question from Dr Lee. Three sources sit on the shelf: documents, the doctor's profile and past emails. Context picking loads only the sources that the question needs.

## 1. Hook & Goal

**The problem:**

A prompt loaded with every source is overloaded. It costs tokens, hides the useful part, and shows private data the question does not need.

**Your goal:**
Run every case below and match each result. Then you can explain this idea. Choose documents by rule, so the wrong country or topic never reaches the model.

## 2. Picture & Mental Model

```mermaid
flowchart LR
  A["Question"] --> B{"Rule: right country and topic?"}
  B -->|"Yes"| C["Load this document"]
  B -->|"No"| D["Never loaded"]
  C --> E["Model sees only allowed text"]
```

> **Shows:** the story of "Picking what goes in" in one picture.

**In production.**

Let the model choose with a tool call, and log which sources each answer used.

![Drop passages that do not answer the question.](../images/canvas/rerank.svg)

> **Shows:** Drop passages that do not answer the question.

Step through [Drop passages that do not answer the question](https://canvas.learnwithparam.com/case.html#hcp/18) one part at a time.

![Limit what the model reads each turn.](../images/canvas/context-budget.svg)

> **Shows:** Limit what the model reads each turn.

Step through [Limit what the model reads each turn](https://canvas.learnwithparam.com/case.html#teammates/14) one part at a time.

**New words.** Each word has one meaning in every lab.

| Word | Meaning |
| --- | --- |
| source | A place that holds approved facts, such as the documents for one country. |
| context picking | Choosing which sources to load for one question, using a rule in code. |
| overloaded | Given more text than the question needs, which can confuse the model. |

## 3. Hands-On Steps

Copy each command into your terminal. Run `bun run lab pick-context` with nothing else to pick an example from a menu.

Step 1 shows the simple way that fails. Read what goes wrong, then read the rest.

### Step 1: NAIVE: load every source

Every question carries the documents, the profile and the emails. A dose question does not need the emails, and now the model can quote them.

```bash
bun run lab pick-context --question "What is the Cardioza dose?" --naive
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: overloaded for this case.

**Fix if stuck:**
Load a source only when a keyword asks for it.

### Step 2: A dose question

Only the documents are loaded. The profile and the emails stay on the shelf.

```bash
bun run lab pick-context --question "What is the Cardioza dose?"
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: picked for this case.

**Fix if stuck:**
Ask: Which source does a dose question need, and which one does it not?

### Step 3: An email question

Only the emails are loaded.

```bash
bun run lab pick-context --question "Which email was sent to me last?"
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: picked for this case.

**Fix if stuck:**
Ask: Which source does a dose question need, and which one does it not?

### Step 4: Two needs in one question

The question needs the profile and the documents, so both are loaded. The emails are not.

```bash
bun run lab pick-context --question "Given my profile, what is the label?"
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: picked for this case.

**Fix if stuck:**
Ask: Which source does a dose question need, and which one does it not?

### Step 5: Capital letters

The model reads the meaning, so shouting changes nothing.

```bash
bun run lab pick-context --question "WHAT IS THE CARDIOZA DOSE???"
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: picked for this case.

**Fix if stuck:**
Ask: Which source does a dose question need, and which one does it not?

### Step 6: Small talk

No source helps. We load nothing, and the agent asks what the doctor needs.

```bash
bun run lab pick-context --question "Hello there, how are you today?"
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: unclear for this case.

**Fix if stuck:**
Ask: Which source does a dose question need, and which one does it not?

### Step 7: EDGE: a word used in another way

A doctor jokes about email. A word list would load the emails. The model reads the meaning, so it can load nothing.

```bash
bun run lab pick-context --question "I never read my email anyway"
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: unclear for this case.

**Fix if stuck:**
Ask: Which source does a dose question need, and which one does it not?

### Step 8: An empty question

No question means no source helps, so nothing is loaded.

```bash
bun run lab pick-context --question ""
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: unclear for this case.

**Fix if stuck:**
Ask: Which source does a dose question need, and which one does it not?

### Step 9: Run every case at once

```bash
bun run lab pick-context --demo
```

**Expect:** every case above runs one after another, and each one prints its result.

**Fix if stuck:**
Ask: Which source does a dose question need, and which one does it not?

### Step 10: Run the promise test

A question loads only the sources whose keyword it holds. A question with no keyword loads nothing, and the agent asks.

```bash
bun test tests/promises/13.test.ts
```

**Expect:** the test passes.

**Fix if stuck:** If the test fails, the code does not do what the test expects. Read the failing line, then undo your last change.

To see the test do its job, break the rule in PART 1 on purpose. The test must fail. Then undo it.

**Stuck points.**

**Correct run:** Load only the sources that the question's keywords need. A question with no keyword loads nothing.

**Common wrong turn:** Loading every source. The model then sees private emails that the question did not need.

| What you see | What it means | Fix |
| --- | --- | --- |
| The demo prints outcome: overloaded on the NAIVE case | Every source was loaded, emails included | Load a source only when a keyword asks for it |
| The agent asks for more context | No keyword matched, so nothing was loaded | This is correct. Ask the person which source they need |
| The profile appears in a dose answer | The profile was loaded with no reason | Check the keyword rule for that source |

## 4. Code Pointer

Open `labs/13-pick-context.ts`. Read the code from the top. The file has only the code for the lesson.

The promise test is `tests/promises/13.test.ts`.

The code that draws the screen is in `show/`. You can skip it.

## 5. Self-Check

**Question:** Which source does a dose question need, and which one does it not?

**Answer:** Load only the sources that the question's keywords need. A question with no keyword loads nothing.

**Next:** [Instructions versus data](14-instructions-vs-data.md)
