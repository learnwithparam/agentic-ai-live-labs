# Trimming the chat history

Each example is an intake chat with a new client. The bot must fill a brief with budget, deadline, scope and contact. Pick a chat by name, such as short, long, changed, no-budget or new. Use --keep to change how many recent messages stay.

## 1. Hook & Goal

**The problem:**

The chat gets long, so old messages are cut. The client said the deadline early. After the cut, the bot asks for it again.

**Your goal:**
Run every case below and match each result. Then you can explain this idea. Keep the pinned facts and drop the old turns.

## 2. Picture & Mental Model

```mermaid
flowchart LR
  A["Client message"] --> B["Fill the brief: budget, deadline, scope, contact"]
  A --> C["Old messages"]
  C --> D["Trim"]
  B --> E["Prompt: the brief and the last four messages"]
  D --> E
```

> **Shows:** the story of "Trimming the chat history" in one picture.

**In production.**

Save each fact in the brief the moment it is said, not at trim time. Show the brief to the client and let them fix it.

![Shrink a long history so it still fits.](../images/canvas/history-trimming.svg)

> **Shows:** Shrink a long history so it still fits.

Step through [Shrink a long history so it still fits](https://canvas.learnwithparam.com/case.html#teammates/16) one part at a time.

**New words.** Each word has one meaning in every lab.

| Word | Meaning |
| --- | --- |
| history | The earlier turns of a chat, which the model reads again on each call. |
| trim | Leave out old turns to make room in the prompt. |
| brief | A short record of the facts a client gave. We fill it as the chat goes on. |

## 3. Hands-On Steps

Copy each command into your terminal. Run `bun run lab history-trimming` with nothing else to pick an example from a menu.

Step 1 shows the simple way that fails. Read what goes wrong, then read the rest.

### Step 1: NAIVE: keep only the last messages

Priya gave the scope, budget and deadline early. Those messages are cut. The bot asks for all three again.

```bash
bun run lab history-trimming --question "Can you send me the quote today?" --chat long --naive --keep 8
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: fact-lost for this case.

**Fix if stuck:**
Fill a brief from every client message before you trim.

### Step 2: A short chat

The chat is short. The brief still holds all four facts, so the quote is ready.

```bash
bun run lab history-trimming --question "What do you need from me next?" --chat short --keep 4
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: quote-ready for this case.

**Fix if stuck:**
Ask: Where could the deadline live after its message is cut?

### Step 3: A long chat, brief kept

More than 20 messages. Only the last four stay. The brief has the deadline, so the quote is ready.

```bash
bun run lab history-trimming --question "Could you put the price and date in an email?" --chat long --keep 4
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: quote-ready for this case.

**Fix if stuck:**
Ask: Where could the deadline live after its message is cut?

### Step 4: The deadline changes

The client said Friday, then Monday. The newest answer replaces the old one in the brief.

```bash
bun run lab history-trimming --question "So are we still starting on Monday?" --chat changed --keep 4
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: quote-ready for this case.

**Fix if stuck:**
Ask: Where could the deadline live after its message is cut?

### Step 5: No messages kept

We keep zero recent messages. The brief alone is enough to write the quote.

```bash
bun run lab history-trimming --question "Please send me the quote." --chat long --keep 0
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: quote-ready for this case.

**Fix if stuck:**
Ask: Where could the deadline live after its message is cut?

### Step 6: EDGE: the client never gave a budget

The brief has a gap. The bot asks only for the budget and nothing else.

```bash
bun run lab history-trimming --question "How long will the site take?" --chat no-budget --keep 4
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: asks: budget for this case.

**Fix if stuck:**
This is correct. The bot asks only for what is missing.

### Step 7: EDGE: a brand new chat

There is no history. The brief is empty, so the bot asks for all four facts. Nothing breaks.

```bash
bun run lab history-trimming --question "Hello, are you open for new work?" --chat new --keep 4
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: asks: budget, deadline, scope, contact for this case.

**Fix if stuck:**
Ask: Where could the deadline live after its message is cut?

### Step 8: Run every case at once

```bash
bun run lab history-trimming --demo
```

**Expect:** every case above runs one after another, and each one prints its result.

**Fix if stuck:**
Ask: Where could the deadline live after its message is cut?

### Step 9: Run the promise test

The brief keeps every fact the client gave, and the newest answer wins. The prompt holds the brief and only the last messages.

```bash
bun test tests/promises/11.test.ts
```

**Expect:** the test passes.

**Fix if stuck:** If the test fails, the code does not do what the test expects. Read the failing line, then undo your last change.

To see the test do its job, break the rule in PART 1 on purpose. The test must fail. Then undo it.

**Stuck points.**

**Correct run:** Fill the brief as the client talks. Send the brief and only the last messages.

**Common wrong turn:** Keeping only the last messages. The deadline was said early, so the bot asks for it again.

| What you see | What it means | Fix |
| --- | --- | --- |
| The demo prints outcome: fact-lost on the NAIVE case | The old messages with the facts were cut | Fill a brief from every client message before you trim |
| The demo prints outcome: asks: budget | The client never gave a budget | This is correct. The bot asks only for what is missing |
| The quote shows an old deadline | An old answer was kept over a newer one | Let the newest answer replace the old one in the brief |

## 4. Code Pointer

Open `labs/11-history-trimming.ts`. Read the code from the top. The file has only the code for the lesson.

The promise test is `tests/promises/11.test.ts`.

The code that draws the screen is in `show/`. You can skip it.

## 5. Self-Check

**Question:** Where could the deadline live after its message is cut?

**Answer:** Fill the brief as the client talks. Send the brief and only the last messages.

**Next:** [Retrieval](12-retrieval.md)
