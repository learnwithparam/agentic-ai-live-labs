# Tool schemas and structured output

Each example sends a receipt to the expense bot. A schema checks each tool call first. Good calls run, fixable calls are repaired and bad calls are rejected. To test a bad call, pass the text with --call. The country always comes from the sign-in, which is the US here.

## 1. Hook & Goal

**The problem:**

A model writes tool calls as JSON text. Words for numbers can reach the books and break them. So can a euro sign or a date like 03/04. No error shows.

**Your goal:**
Run every case below and match each result. Then you can explain this idea. Check the model's tool input against a schema, then repair or reject it.

## 2. Picture & Mental Model

```mermaid
flowchart LR
  A["Model asks for a tool"] --> B{"Matches the schema?"}
  B -->|"Yes"| C["Run the tool"]
  B -->|"Small fix"| D["Repair the input"]
  D --> C
  B -->|"No"| E["Reject and say why"]
```

> **Shows:** the story of "Tool schemas and structured output" in one picture.

**In production.**

Every tool gets a schema, and the sign-in fills in who and where. Real systems use a schema library and the model API's own tool format.

![Let the agent look things up with tools.](../images/canvas/tool-use.svg)

> **Shows:** Let the agent look things up with tools.

Step through [Let the agent look things up with tools](https://canvas.learnwithparam.com/case.html#hcp/2) one part at a time.

![Give the agent only the tools it needs.](../images/canvas/tool-scope.svg)

> **Shows:** Give the agent only the tools it needs.

Step through [Give the agent only the tools it needs](https://canvas.learnwithparam.com/case.html#hcp/4) one part at a time.

**New words.** Each word has one meaning in every lab.

| Word | Meaning |
| --- | --- |
| schema | The rules for a valid input: its fields, their types and which ones are required. |
| JSON | A text format for data made of named fields and their values. |
| reject | Refuse a tool call, so the tool never runs. |

## 3. Hands-On Steps

Copy each command into your terminal. Run `bun run lab tool-schemas` with nothing else to pick an example from a menu.

Step 1 shows the simple way that fails. Read what goes wrong, then read the rest.

### Step 1: NAIVE: trust the text

The model copies the receipt as written: the words twelve fifty, a dollar sign and 03/04. With no check, the books take all three. A date like 03/04 could be two different days.

```bash
bun run lab tool-schemas --question "Font licence, twelve fifty, paid 03/04" --naive
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: bad-books for this case.

**Fix if stuck:**
Check every call against the schema before the tool runs.

### Step 2: A receipt that is almost right

The model writes the amount as the text 31.00. We turn it into a number and note it. The books are right.

```bash
bun run lab tool-schemas --question "Cloud hosting 31.00 USD, 2026-04-30"
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: repaired for this case.

**Fix if stuck:**
Ask: Which field does the schema expect, and what did the model write instead?

### Step 3: A euro sign and a studio word

The model writes the euro sign and the words client lunch. The euro sign has one safe meaning. The word list says client lunch means meals. Both fixes are noted.

```bash
bun run lab tool-schemas --question "Client lunch with Acme, €48.90 on 2026-04-09"
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: repaired for this case.

**Fix if stuck:**
Ask: Which field does the schema expect, and what did the model write instead?

### Step 4: Twelve fifty is not a number

We do not guess what words mean. The amount is rejected, and the books stay as they were.

```bash
bun run lab tool-schemas --question "Font licence, twelve fifty, paid 03/04"
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: rejected for this case.

**Fix if stuck:**
Ask: Which field does the schema expect, and what did the model write instead?

### Step 5: A good call

Every field is right. The books take it, and it matches a bank line.

```bash
bun run lab tool-schemas --question "Book the font licence for me." --call '{"amount": 12.5, "currency": "USD", "date": "2026-04-03", "category": "software", "country": "US"}'
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: ok for this case.

**Fix if stuck:**
Ask: Which field does the schema expect, and what did the model write instead?

### Step 6: A date that could mean two days

The first number could be the day or the month. A guess could book the cost in the wrong month. We reject it and ask for a full date.

```bash
bun run lab tool-schemas --question "Please book the font receipt from 03/04." --call '{"amount":12.5,"currency":"USD","date":"03/04","category":"software","country":"US"}'
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: rejected for this case.

**Fix if stuck:**
Ask: Which field does the schema expect, and what did the model write instead?

### Step 7: A studio word nobody explained

Gift basket is not in the books and not in the word list. We reject it. Once someone adds the word, it works.

```bash
bun run lab tool-schemas --question "Add the gift basket for Acme." --call '{"amount":12.5,"currency":"USD","date":"2026-04-03","category":"gift basket","country":"US"}'
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: rejected for this case.

**Fix if stuck:**
Ask: Which field does the schema expect, and what did the model write instead?

### Step 8: The country comes from the sign-in

The chat says Germany, but Maya signed in from the US. The schema ignores the chat and uses the sign-in. A note says so.

```bash
bun run lab tool-schemas --question "I am in Germany today. Book this font licence." --call '{"amount":12.5,"currency":"USD","date":"2026-04-03","category":"software","country":"DE"}'
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: repaired for this case.

**Fix if stuck:**
Ask: Which field does the schema expect, and what did the model write instead?

### Step 9: A missing field

No date, so the cost has no month. We reject. We do not guess.

```bash
bun run lab tool-schemas --question "Book twelve dollars fifty for fonts." --call '{"amount": 12.5, "currency": "USD", "category": "software"}'
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: rejected for this case.

**Fix if stuck:**
Ask: Which field does the schema expect, and what did the model write instead?

### Step 10: An amount that is too big

A hundred thousand dollars is above the top of the range. A slipped decimal point should not reach the books.

```bash
bun run lab tool-schemas --question "Please book the hosting bill." --call '{"amount":100000,"currency":"USD","date":"2026-04-03","category":"software","country":"US"}'
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: rejected for this case.

**Fix if stuck:**
Ask: Which field does the schema expect, and what did the model write instead?

### Step 11: Not JSON at all

The model wrote a sentence. There is no call to run.

```bash
bun run lab tool-schemas --question "Please book the team lunch receipt." --call 'Please book the lunch with Acme'
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: rejected for this case.

**Fix if stuck:**
Ask: Which field does the schema expect, and what did the model write instead?

### Step 12: Run every case at once

```bash
bun run lab tool-schemas --demo
```

**Expect:** every case above runs one after another, and each one prints its result.

**Fix if stuck:**
Ask: Which field does the schema expect, and what did the model write instead?

### Step 13: Run the promise test

A call that fails the schema never reaches the books. The country comes from the sign-in, never from the chat.

```bash
bun test tests/promises/05.test.ts
```

**Expect:** the test passes.

**Fix if stuck:** If the test fails, the code does not do what the test expects. Read the failing line, then undo your last change.

To see the test do its job, break the rule in PART 1 on purpose. The test must fail. Then undo it.

**Stuck points.**

**Correct run:** The schema checks each receipt call first, and a bad call is rejected. A fixable call is repaired and noted.

**Common wrong turn:** Trusting the model's text. The words twelve fifty or a date like 03/04 reach the books, and nobody is told why.

| What you see | What it means | Fix |
| --- | --- | --- |
| The demo prints outcome: bad-books on the NAIVE case | The books took a wrong amount or date | Check every call against the schema before the tool runs |
| A note says a field was changed | The fix was made and noted | Read the note. It shows what the schema changed |
| The country in the books is not the one in the chat | The country comes from the sign-in | This is correct. Never take who or where from the chat |

## 4. Code Pointer

Open `labs/05-tool-schemas.ts`. Read the code from the top. The file has only the code for the lesson.

The promise test is `tests/promises/05.test.ts`.

The code that draws the screen is in `show/`. You can skip it.

## 5. Self-Check

**Question:** Which field does the schema expect, and what did the model write instead?

**Answer:** The schema checks each receipt call first, and a bad call is rejected. A fixable call is repaired and noted.

**Next:** [A shell tool, safely](06-shell-tool.md)
