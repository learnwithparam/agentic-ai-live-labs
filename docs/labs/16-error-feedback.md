# A useful error

Each example is a receipt the Expense Manager must file, such as the font licence. The model writes the filing call, reads each error, and fixes the call, up to 3 tries. Each try after a failure is a retry.

## 1. Hook & Goal

**The problem:**

A bare ERROR gives the model no hint to fix. It repeats the same call until the loop runs out.

**Your goal:**
Run every case below and match each result. Then you can explain this idea. Show the model its error and retry a set number of times.

## 2. Picture & Mental Model

```mermaid
flowchart LR
  A["Filing call has a wrong category"] --> B["API names the allowed ones"]
  B --> C["Model tries again"]
  C --> D{"Fixed, within the retry limit?"}
  D -->|"Yes"| E["Done"]
  D -->|"No"| F["Ask a person"]
```

> **Shows:** the story of "A useful error" in one picture.

**In production.**

Write every tool error for a reader that cannot ask questions. Name the allowed values, and count how often each error appears.

![Retry a failed tool call using the error.](../images/canvas/error-retry.svg)

> **Shows:** Retry a failed tool call using the error.

Step through [Retry a failed tool call using the error](https://canvas.learnwithparam.com/case.html#teammates/7) one part at a time.

**New words.** Each word has one meaning in every lab.

| Word | Meaning |
| --- | --- |
| retry | Try the same call again after it failed. |
| hint | A short line that says what the error expected, so the model can fix its call. |
| ask a person | Stop and let a person decide, because only they know what was meant. |

## 3. Hands-On Steps

Copy each command into your terminal. Run `bun run lab error-feedback` with nothing else to pick an example from a menu.

Step 1 shows the simple way that fails. Read what goes wrong, then read the rest.

### Step 1: NAIVE: an error that says nothing

The model writes the category fonts, which the API does not accept. The error only says ERROR, so the model sends the same call three times and gives up.

```bash
bun run lab error-feedback --question "File the font licence receipt." --naive
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: gave-up for this case.

**Fix if stuck:**
Name the allowed categories in the error text.

### Step 2: A call that works

The task names the category. Nothing to fix, so one try.

```bash
bun run lab error-feedback --question "File the cloud hosting bill as hosting."
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: answered for this case.

**Fix if stuck:**
Ask: What would the model need to read to change its call?

### Step 3: A category the API does not know

The model writes lunch. The error lists the five categories, so the model picks meals and tries again.

```bash
bun run lab error-feedback --question "File the Acme client lunch."
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: fixed for this case.

**Fix if stuck:**
Ask: What would the model need to read to change its call?

### Step 4: A receipt id with a typo

The model writes a receipt id that does not exist. The error lists the real ids, so the model picks the right one.

```bash
bun run lab error-feedback --question "Please book the train ticket as travel."
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: fixed for this case.

**Fix if stuck:**
Ask: What would the model need to read to change its call?

### Step 5: EDGE: two mistakes in one call

The receipt id is fixed first, then the category. That is three tries, which is exactly the limit.

```bash
bun run lab error-feedback --question "Next, the font licence receipt."
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: fixed for this case.

**Fix if stuck:**
Ask: What would the model need to read to change its call?

### Step 6: A receipt that fits no category

Gift cards are not software, meals, hosting, travel or office. The model must not pick one at random, so a person decides.

```bash
bun run lab error-feedback --question "Can you file the team gift cards?"
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: ask-person for this case.

**Fix if stuck:**
Ask: What would the model need to read to change its call?

### Step 7: A receipt nobody has seen

There is no parking receipt in the books. The model cannot guess one, so a person decides.

```bash
bun run lab error-feedback --question "Please handle the parking fine from Friday."
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: ask-person for this case.

**Fix if stuck:**
Ask: What would the model need to read to change its call?

### Step 8: Run every case at once

```bash
bun run lab error-feedback --demo
```

**Expect:** every case above runs one after another, and each one prints its result.

**Fix if stuck:**
Ask: What would the model need to read to change its call?

### Step 9: Run the promise test

An error says what is valid. Retries are capped. A receipt that fits no category means we ask a person.

```bash
bun test tests/promises/16.test.ts
```

**Expect:** the test passes.

**Fix if stuck:** If the test fails, the code does not do what the test expects. Read the failing line, then undo your last change.

To see the test do its job, break the rule in PART 1 on purpose. The test must fail. Then undo it.

**Stuck points.**

**Correct run:** Return an error that says what is valid, so the model can fix its call. A call that cannot be fixed goes to a person.

**Common wrong turn:** Returning a bare ERROR. The model repeats the same call until it runs out of tries.

| What you see | What it means | Fix |
| --- | --- | --- |
| The demo prints outcome: gave-up on the NAIVE case | The same call was sent three times | Name the allowed categories in the error text |
| The model fixed its call, and the tool ran | The error said what was wrong | This is correct. The hint did its job |
| A retry never stops | The retry cap is missing | Cap the retries, then ask a person |

## 4. Code Pointer

Open `labs/16-error-feedback.ts`. Read the code from the top. The file has only the code for the lesson.

The promise test is `tests/promises/16.test.ts`.

The code that draws the screen is in `show/`. You can skip it.

## 5. Self-Check

**Question:** What would the model need to read to change its call?

**Answer:** Return an error that says what is valid, so the model can fix its call. A call that cannot be fixed goes to a person.

**Next:** [Plan, then act](17-plan-then-act.md)
