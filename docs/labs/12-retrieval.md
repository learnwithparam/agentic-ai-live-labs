# Retrieval

Each example is a question about a drug. Six invented chunks are searched. Each chunk gets a score for how well it matches. Use --country DE for a German doctor, and only chunks from that country are searched.

## 1. Hook & Goal

**The problem:**

The model cannot read every document. If retrieval sends the wrong chunk, the model answers from the wrong source.

**Your goal:**
Run every case below and match each result. Then you can explain this idea. Find the right passages, cite them, and see where keyword search fails.

## 2. Picture & Mental Model

```mermaid
flowchart LR
  A["Question"] --> B["Find matching passages"]
  B --> C["Rank the best few"]
  C --> D["Model answers and cites them"]
```

> **Shows:** the story of "Retrieval" in one picture.

**In production.**

The search ranks with BM25, a standard ranking for words. Rank by meaning too, as src/meaning.ts does with --meaning --live. Clean the data first. Filter by country and approval before the search. Log which chunk ids were sent on every answer.

![Read the approved labels from the PDF files.](../images/canvas/label-parsing.svg)

> **Shows:** Read the approved labels from the PDF files.

Step through [Read the approved labels from the PDF files](https://canvas.learnwithparam.com/case.html#hcp/16) one part at a time.

**New words.** Each word has one meaning in every lab.

| Word | Meaning |
| --- | --- |
| chunk | A small piece of a document, such as one paragraph. |
| BM25 | A standard formula that scores a chunk by the rare words it shares with the question. |
| score | A number that says how well one chunk matches the question. |
| retrieval | Finding the chunks that best answer a question, before the model reads them. |

## 3. Hands-On Steps

Copy each command into your terminal. Run `bun run lab retrieval` with nothing else to pick an example from a menu.

Step 1 shows the simple way that fails. Read what goes wrong, then read the rest.

### Step 1: NAIVE: best chunk from anywhere

A German doctor asks for the dose. Two chunks match equally well and the US chunk comes first. The doctor gets the US dose.

```bash
bun run lab retrieval --question "What dose of Cardioza should an adult take?" --naive --country DE
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: wrong-country for this case.

**Fix if stuck:**
Filter by country before ranking.

### Step 2: A US doctor asks for a dose

The right chunk matches on two words. The side effects chunk matches on only one, so it stays out.

```bash
bun run lab retrieval --question "What is the dose of Cardioza?" --country US
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: found for this case.

**Fix if stuck:**
Ask: Which filter must run before the score?

### Step 3: A German doctor asks for a dose

The same question gives the German chunk, because we filter by country first.

```bash
bun run lab retrieval --question "What is the dose of Cardioza?" --country DE
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: found for this case.

**Fix if stuck:**
Ask: Which filter must run before the score?

### Step 4: A different topic for one drug

Side effects of the same drug. The score picks the side effects chunk and not the dose chunk.

```bash
bun run lab retrieval --question "What are the side effects of Cardioza?" --country US
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: found for this case.

**Fix if stuck:**
Ask: Which filter must run before the score?

### Step 5: Two drugs in one question

Both drugs match, so we send two chunks. We never send more than two.

```bash
bun run lab retrieval --question "Cardioza dose and Neurovex dose" --country US
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: found for this case.

**Fix if stuck:**
Ask: Which filter must run before the score?

### Step 6: Capital letters and punctuation

The words are cleaned first, so shouting does not change the answer.

```bash
bun run lab retrieval --question "WHAT IS THE CARDIOZA DOSE?!" --country US
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: found for this case.

**Fix if stuck:**
Ask: Which filter must run before the score?

### Step 7: A question with one matching word

Only the drug name matches. One word is too weak to trust. We ask the doctor to say more.

```bash
bun run lab retrieval --question "Can you tell me about Cardioza please?" --country US
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: too-vague for this case.

**Fix if stuck:**
Ask: Which filter must run before the score?

### Step 8: A drug with no chunk in this country

Dermalin has only a US chunk. We never fall back to another country. We say there is no source.

```bash
bun run lab retrieval --question "How do I use the Dermalin cream?" --country DE
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: no-source for this case.

**Fix if stuck:**
This is correct. Say there is no source.

### Step 9: Nothing to do with drugs

No word matches any chunk. The answer is no source. We do not send the closest bad match.

```bash
bun run lab retrieval --question "What is the weather in Berlin today?" --country DE
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: no-source for this case.

**Fix if stuck:**
This is correct. Say there is no source.

### Step 10: Run every case at once

```bash
bun run lab retrieval --demo
```

**Expect:** every case above runs one after another, and each one prints its result.

**Fix if stuck:**
Ask: Which filter must run before the score?

### Step 11: Run the promise test

Only chunks from the doctor's country, with a strong score, are returned. Otherwise we say there is no source.

```bash
bun test tests/promises/12.test.ts
```

**Expect:** the test passes.

**Fix if stuck:** If the test fails, the code does not do what the test expects. Read the failing line, then undo your last change.

To see the test do its job, break the rule in PART 1 on purpose. The test must fail. Then undo it.

**Stuck points.**

**Correct run:** Search only the doctor's country, score the chunks, and return the strong ones. Say so when none are strong.

**Common wrong turn:** Searching all countries. The best match may come from another country, which gives the wrong dose.

| What you see | What it means | Fix |
| --- | --- | --- |
| The demo prints outcome: wrong-country on the NAIVE case | A chunk from another country was returned | Filter by country before ranking |
| The demo prints outcome: no-source | No chunk has a strong score for this country | This is correct. Say there is no source |
| Two chunks tie on score | The score cannot pick one | Sort ties in a fixed order, so the answer never changes |

## 4. Code Pointer

Open `labs/12-retrieval.ts`. Read the code from the top. The file has only the code for the lesson.

The promise test is `tests/promises/12.test.ts`.

The code that draws the screen is in `show/`. You can skip it.

## 5. Self-Check

**Question:** Which filter must run before the score?

**Answer:** Search only the doctor's country, score the chunks, and return the strong ones. Say so when none are strong.

**Next:** [Picking the right context](13-pick-context.md)
