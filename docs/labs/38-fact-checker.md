# Check every sentence of a draft

Each example is an email draft that a person wrote. Code checks each sentence. A claim needs a citation, such as [CARDIOZA-US], and the document's own words, word for word. Give the draft with --draft, and the doctor's country with --country.

## 1. Hook & Goal

**The problem:**

A draft can cite a real document and still say something that document never says. A model that reviews its own draft has no new facts.

**Your goal:**
Run every case below and match each result. Then you can explain this idea. Check every sentence of a draft against approved claims.

## 2. Picture & Mental Model

```mermaid
flowchart LR
  A["Draft"] --> B["Split into sentences"]
  B --> C{"Each one has an approved source?"}
  C -->|"Yes"| D["Keep"]
  C -->|"No"| E["Block the draft"]
```

> **Shows:** the story of "Check every sentence of a draft" in one picture.

**In production.**

Use a trained claim finder to catch claims that name no drug. Send each blocked sentence to a medical reviewer, and keep the result in the log.

![Check every sentence of a sales email.](../images/canvas/fact-check.svg)

> **Shows:** Check every sentence of a sales email.

Step through [Check every sentence of a sales email](https://canvas.learnwithparam.com/case.html#hcp/37) one part at a time.

**New words.** Each word has one meaning in every lab.

| Word | Meaning |
| --- | --- |
| claim | A sentence that says something about a drug, such as its dose. |
| citation | The name of a source in square brackets, such as [CARDIOZA-US]. |
| word for word | The same words as the source, with nothing changed. |

## 3. Hands-On Steps

Copy each command into your terminal. Run `bun run lab fact-checker` with nothing else to pick an example from a menu.

Step 1 shows the simple way that fails. Read what goes wrong, then read the rest.

### Step 1: NAIVE: ask the model if it is fine

The draft says Cardioza is safe for children. The document says nothing like that. The model has no new facts, so it says the draft is fine.

```bash
bun run lab fact-checker --demo
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: self-approved for this case.

**Fix if stuck:**
Check each claim against the document in code.

### Step 2: Every sentence is checked

The same draft goes to the claim checker. The sentence about children is not in CARDIOZA-US, so the email is blocked.

```bash
bun run lab fact-checker --demo
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: blocked for this case.

**Fix if stuck:**
Ask: Which words in the document say this, word for word?

### Step 3: A good draft

The dose sentence is word for word in CARDIOZA-US. The other two are plain talk.

```bash
bun run lab fact-checker --demo
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: sent for this case.

**Fix if stuck:**
Ask: Which words in the document say this, word for word?

### Step 4: EDGE: the wrong country

Dr. Weber is in Germany. CARDIOZA-US is the US label, so its dose is not for him.

```bash
bun run lab fact-checker --demo
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: blocked for this case.

**Fix if stuck:**
Ask: Which words in the document say this, word for word?

### Step 5: EDGE: only the last sentence is bad

The first sentences are good. The last one is a new claim. It is found, and it is the only one named.

```bash
bun run lab fact-checker --demo
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: blocked for this case.

**Fix if stuck:**
Ask: Which words in the document say this, word for word?

### Step 6: Run every case at once

```bash
bun run lab fact-checker --demo
```

**Expect:** every case above runs one after another, and each one prints its result.

**Fix if stuck:**
Ask: Which words in the document say this, word for word?

### Step 7: Run the promise test

Every sentence is checked. A claim needs a citation, a document for this country, and the document's own words. One bad sentence blocks the email.

```bash
bun test tests/promises/38.test.ts
```

**Expect:** the test passes.

**Fix if stuck:** If the test fails, the code does not do what the test expects. Read the failing line, then undo your last change.

To see the test do its job, break the rule in PART 1 on purpose. The test must fail. Then undo it.

**Stuck points.**

**Correct run:** Check each sentence. A claim needs a citation, a document for this country, and the document's own words.

**Common wrong turn:** Asking the model if the draft is fine. It has no new facts, so it says yes to a claim with no source.

| What you see | What it means | Fix |
| --- | --- | --- |
| The demo prints outcome: self-approved on the NAIVE case | The model approved a claim that no document makes | Check each claim against the document in code |
| The email is blocked | One sentence failed the check | Read the blocked sentence, then fix or remove it |
| A claim has a citation but still fails | The words do not match the document | Quote the document word for word |

## 4. Code Pointer

Open `labs/38-fact-checker.ts`. Read the code from the top. The file has only the code for the lesson.

The promise test is `tests/promises/38.test.ts`.

The code that draws the screen is in `show/`. You can skip it.

## 5. Self-Check

**Question:** Which words in the document say this, word for word?

**Answer:** Check each sentence. A claim needs a citation, a document for this country, and the document's own words.

**Next:** [Country rules and revocation](39-revocation.md)
