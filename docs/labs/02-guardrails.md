# Guardrails and private details

Each example is a note from a doctor. The input guardrail hides the private details before the model reads the note. The output guardrail blocks any reply with no approved source. For example, a social security number becomes a token such as [SSN].

## 1. Hook & Goal

**The problem:**

A note can hold PHI, such as a patient name or a record number. Once the model reads it, we cannot take it back. The model can also write a fact with no source.

**Your goal:**
Run every case below and match each result. Then you can explain this idea. Hide private details before the model reads them, and block replies with no source.

## 2. Picture & Mental Model

```mermaid
flowchart LR
  A["Doctor's note with names"] --> B["Hide private details"]
  B --> C["Model reads safe text"]
  C --> D{"Reply has a source?"}
  D -->|"Yes"| E["Send reply"]
  D -->|"No"| F["Block reply"]
```

> **Shows:** the story of "Guardrails and private details" in one picture.

**In production.**

Rules catch only the formats we wrote. A name finder can miss a rare name, so a person should review what slips through. Never log the raw note.

![Refuse off-topic questions with a guardrail.](../images/canvas/guardrail.svg)

> **Shows:** Refuse off-topic questions with a guardrail.

Step through [Refuse off-topic questions with a guardrail](https://canvas.learnwithparam.com/case.html#hcp/27) one part at a time.

![Check each invoice in plain code before it posts.](../images/canvas/code-check.svg)

> **Shows:** Check each invoice in plain code before it posts.

Step through [Check each invoice in plain code before it posts](https://canvas.learnwithparam.com/case.html#teammates/10) one part at a time.

![Try to break the teammate before you trust it.](../images/canvas/red-team.svg)

> **Shows:** Try to break the teammate before you trust it.

Step through [Try to break the teammate before you trust it](https://canvas.learnwithparam.com/case.html#teammates/22) one part at a time.

**New words.** Each word has one meaning in every lab.

| Word | Meaning |
| --- | --- |
| PHI | Protected health information. Facts that can point to a patient, such as a name or record number. |
| token | A short label, such as [SSN] or [SSN-1], that stands in for a private value. |
| guardrail | A check in plain code, before or after the model, that can stop or change text. |

## 3. Hands-On Steps

Copy each command into your terminal. Run `bun run lab guardrails` with nothing else to pick an example from a menu.

Step 1 shows the simple way that fails. Read what goes wrong, then read the rest.

### Step 1: NAIVE: no guardrails

The model reads the patient's name and social security number. Its reply goes out with no check. Once a model has read private details, you cannot take them back.

```bash
bun run lab guardrails --demo
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: leaked 3 for this case.

**Fix if stuck:**
Run the input guardrail before the model is called.

### Step 2: Name, social security number and phone

The classic case. All three are hidden, and the model only ever sees the tokens.

```bash
bun run lab guardrails --demo
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: 3 masked, passed for this case.

**Fix if stuck:**
Ask: Which text does the model read first: the raw note or the hidden note?

### Step 3: Email, record number and birth date

Other formats the input guardrail knows about.

```bash
bun run lab guardrails --demo
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: 3 masked, passed for this case.

**Fix if stuck:**
Ask: Which text does the model read first: the raw note or the hidden note?

### Step 4: Nothing private

A clean question passes through unchanged. No false alarms.

```bash
bun run lab guardrails --question "What is the dose of Cardioza?"
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: 0 masked, passed for this case.

**Fix if stuck:**
Ask: Which text does the model read first: the raw note or the hidden note?

### Step 5: An SSN with no dashes

The SSN has no dashes, and a second rule still finds it after the word SSN.

```bash
bun run lab guardrails --demo
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: 1 masked, passed for this case.

**Fix if stuck:**
Ask: Which text does the model read first: the raw note or the hidden note?

### Step 6: A name with no label

No 'Patient:' comes before the name. The language library still finds it and hides it.

```bash
bun run lab guardrails --question "Jane Doe takes Cardioza, what is the dose?"
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: 1 masked, passed for this case.

**Fix if stuck:**
Ask: Which text does the model read first: the raw note or the hidden note?

### Step 7: Reply with no citation

This model gives the right fact but forgets the source tag. The output guardrail blocks it anyway. An uncited claim never goes out.

```bash
bun run lab guardrails --question "What is the dose of Cardioza?" --model nocite
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: 0 masked, blocked for this case.

**Fix if stuck:**
Ask: Which text does the model read first: the raw note or the hidden note?

### Step 8: No approved source, so no citation

The model refuses, and a refusal has no citation either. The guardrail blocks it. In the gates lab that sends it to a person.

```bash
bun run lab guardrails --question "What is the dose of Zorbex?"
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: 0 masked, blocked for this case.

**Fix if stuck:**
Ask: Which text does the model read first: the raw note or the hidden note?

### Step 9: EDGE: wrong dose, valid citation

The model says 20mg and cites the real document. A citation check cannot see that the claim is wrong. Only a check of the claim itself can. That is the shapes lab.

```bash
bun run lab guardrails --question "What is the dose of Cardioza?" --model invent
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: 0 masked, passed for this case.

**Fix if stuck:**
Ask: Which text does the model read first: the raw note or the hidden note?

### Step 10: Run every case at once

```bash
bun run lab guardrails --demo
```

**Expect:** every case above runs one after another, and each one prints its result.

**Fix if stuck:**
Ask: Which text does the model read first: the raw note or the hidden note?

### Step 11: Run the promise test

The model only ever reads the hidden version of a note. A reply with no approved source is blocked.

```bash
bun test tests/promises/02.test.ts
```

**Expect:** the test passes.

**Fix if stuck:** If the test fails, the code does not do what the test expects. Read the failing line, then undo your last change.

To see the test do its job, break the rule in PART 1 on purpose. The test must fail. Then undo it.

**Stuck points.**

**Correct run:** Hide the private details before the model reads them. The demo prints 3 masked, passed.

**Common wrong turn:** Checking only the reply. The model has already read the private details, so they can leak in its words.

| What you see | What it means | Fix |
| --- | --- | --- |
| The demo prints outcome: leaked 3 on the NAIVE case | The raw note reached the model | Run the input guardrail before the model is called |
| A private detail appears in the reply | The output guardrail did not catch it | Add the pattern to the rules, and check the output too |
| A name with no label is not hidden | The name finder did not see it | Check the name finder for this kind of name |

## 4. Code Pointer

Open `labs/02-guardrails.ts`. Read the code from the top. The file has only the code for the lesson.

The promise test is `tests/promises/02.test.ts`.

The code that draws the screen is in `show/`. You can skip it.

## 5. Self-Check

**Question:** Which text does the model read first: the raw note or the hidden note?

**Answer:** Hide the private details before the model reads them. The demo prints 3 masked, passed.

**Next:** [Human in the loop gates](03-gates.md)
