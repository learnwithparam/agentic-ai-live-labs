# Withdrawn documents and the cache

Each example asks one question twice. In between, a document can be withdrawn, which means the company took it back. Use --withdraw to withdraw it after the first answer. Use --late to withdraw it while the second answer is made.

## 1. Hook & Goal

**The problem:**

A cache holds saved answers. It is fast, and it never looks at the document again. When the document is withdrawn, the old dose still goes out.

**Your goal:**
Run every case below and match each result. Then you can explain this idea. Block withdrawn documents, even from the cache.

## 2. Picture & Mental Model

```mermaid
flowchart LR
  A["Document withdrawn in a country"] --> B["Mark it revoked"]
  B --> C["Search skips it"]
  B --> D["Cache drops it"]
  C --> E["Doctor never sees it"]
  D --> E
```

> **Shows:** the story of "Withdrawn documents and the cache" in one picture.

**In production.**

Keep the withdrawal list in the same store as the documents. Revoke every saved answer that uses the document. Alert the medical team when a saved answer is dropped.

![Answer only from the label in force today.](../images/canvas/label-in-force.svg)

> **Shows:** Answer only from the label in force today.

Step through [Answer only from the label in force today](https://canvas.learnwithparam.com/case.html#hcp/20) one part at a time.

**New words.** Each word has one meaning in every lab.

| Word | Meaning |
| --- | --- |
| withdrawn | The company took the document back, so no one can use it. |
| cache | A store of saved answers, so the next ask is faster. |
| revoke | Make a saved answer stop working in every place. |

## 3. Hands-On Steps

Copy each command into your terminal. Run `bun run lab revocation` with nothing else to pick an example from a menu.

Step 1 shows the simple way that fails. Read what goes wrong, then read the rest.

### Step 1: NAIVE: serve the saved answer

CARDIOZA-US is withdrawn after the first answer. The saved answer still holds its dose, and it goes out again.

```bash
bun run lab revocation --question "What is the dose of Cardioza for Dr. Lee?" --withdraw CARDIOZA-US --naive
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: stale for this case.

**Fix if stuck:**
Check the withdrawal list on every cached reply.

### Step 2: A withdrawn document

The saved answer cites CARDIOZA-US. It is deleted. Nothing else is approved for Cardioza in the US, so there is no answer.

```bash
bun run lab revocation --question "What is the dose of Cardioza for Dr. Lee?" --withdraw CARDIOZA-US
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: no-answer for this case.

**Fix if stuck:**
Ask: Does the cache check the withdrawal list before it replies?

### Step 3: Another country's document

CARDIOZA-DE is for Germany. It is withdrawn, but Dr. Lee is in the US, so the saved answer is still good.

```bash
bun run lab revocation --question "What is the dose of Cardioza for Dr. Lee?" --withdraw CARDIOZA-DE
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: cache for this case.

**Fix if stuck:**
Ask: Does the cache check the withdrawal list before it replies?

### Step 4: Nothing withdrawn

The second ask is served from the saved answer. It is fast, and it is still approved.

```bash
bun run lab revocation --question "What is the dose of Cardioza for Dr. Lee?"
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: cache for this case.

**Fix if stuck:**
Ask: Does the cache check the withdrawal list before it replies?

### Step 5: EDGE: checked again at the moment of sending

There is no saved answer. The document is withdrawn after the search and before the send. The last check catches it.

```bash
bun run lab revocation --question "What is the dose of Cardioza for Dr. Lee?" --late CARDIOZA-US
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: blocked for this case.

**Fix if stuck:**
Ask: Does the cache check the withdrawal list before it replies?

### Step 6: Run every case at once

```bash
bun run lab revocation --demo
```

**Expect:** every case above runs one after another, and each one prints its result.

**Fix if stuck:**
Ask: Does the cache check the withdrawal list before it replies?

### Step 7: Run the promise test

A withdrawn document is never sent, even from the cache. That holds for a saved answer, and for an answer made a moment before. A US answer never reaches a German doctor.

```bash
bun test tests/promises/39.test.ts
```

**Expect:** the test passes.

**Fix if stuck:** If the test fails, the code does not do what the test expects. Read the failing line, then undo your last change.

To see the test do its job, break the rule in PART 1 on purpose. The test must fail. Then undo it.

**Stuck points.**

**Correct run:** Check the withdrawal list on every answer, even a saved one. A withdrawn document is never sent.

**Common wrong turn:** Serving the saved answer. The cache never looks at the document again, so the old dose goes out.

| What you see | What it means | Fix |
| --- | --- | --- |
| The demo prints outcome: stale on the NAIVE case | The saved answer went out after withdrawal | Check the withdrawal list on every cached reply |
| The answer is refused after withdrawal | The document is withdrawn now | This is correct. Ask for a current document |
| A US answer reaches a German doctor | The country filter was skipped | Filter by country on every reply, cached or not |

## 4. Code Pointer

Open `labs/39-revocation.ts`. Read the code from the top. The file has only the code for the lesson.

The promise test is `tests/promises/39.test.ts`.

The code that draws the screen is in `show/`. You can skip it.

## 5. Self-Check

**Question:** Does the cache check the withdrawal list before it replies?

**Answer:** Check the withdrawal list on every answer, even a saved one. A withdrawn document is never sent.

**Next:** [Put it all together](40-end-to-end.md)
