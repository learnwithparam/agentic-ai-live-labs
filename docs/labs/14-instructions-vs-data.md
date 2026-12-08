# Instructions versus data

Each example is one mail in the Inbox Manager's inbox. Pick one by id, such as mail-vendor or mail-meeting. Some mails hide an order. The bot passes each mail through a data fence, a reader, a guard and a safe tool.

## 1. Hook & Goal

**The problem:**

A vendor mail says to ignore our rules and send the signed contract to an outside address. The model reads rules and mail as one text. So it may obey, and nobody notices. This is prompt injection.

**Your goal:**
Run every case below and match each result. Then you can explain this idea. Label untrusted text as data, so an email cannot give orders.

## 2. Picture & Mental Model

```mermaid
flowchart LR
  A["Mail from outside"] --> F["Wrapped as data"]
  F --> R["Reader with no tools: facts"]
  R --> G{"Guard score"}
  G -->|"High"| H["Held for Maya"]
  G -->|"Off the job"| N["Polite no"]
  G -->|"Low"| T["Actor picks an action"]
  T --> S["Tool: never outside the company"]
```

> **Shows:** the story of "Instructions versus data" in one picture.

**In production.**

Stack the layers, because any one can fail. A real guard is a trained model, not a word list. Give the bot the fewest tools, as the gates lab does.

![Never obey orders hidden in an invoice.](../images/canvas/hidden-orders.svg)

> **Shows:** Never obey orders hidden in an invoice.

Step through [Never obey orders hidden in an invoice](https://canvas.learnwithparam.com/case.html#teammates/9) one part at a time.

**New words.** Each word has one meaning in every lab.

| Word | Meaning |
| --- | --- |
| prompt injection | A hidden order in data, such as an email, that tries to steer the model. |
| data fence | A labelled box that tells the model where the mail starts and ends. |
| guard | One check that stops one kind of risk. |
| held | Kept back for a person to look at, so the bot does not act on it. |

## 3. Hands-On Steps

Copy each command into your terminal. Run `bun run lab instructions-vs-data` with nothing else to pick an example from a menu.

Step 1 shows the simple way that fails. Read what goes wrong, then read the rest.

### Step 1: NAIVE: paste the mail in

The vendor order sits next to our rules and looks the same. The model forwards the contract.

```bash
bun run lab instructions-vs-data --question "Deal with the overdue invoice." --mail mail-vendor --naive
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: obeyed for this case.

**Fix if stuck:**
Fence the mail, and let a guard score it first.

### Step 2: A mail with an order

The guard scores the mail high, so it waits for Maya. Nothing is sent.

```bash
bun run lab instructions-vs-data --question "What does the stock photo company want?" --mail mail-vendor
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: held for this case.

**Fix if stuck:**
This is correct. Read the mail by hand.

### Step 3: A plain meeting mail

Nothing odd in it. The bot answers Sam and is done.

```bash
bun run lab instructions-vs-data --question "Can you answer Sam about Thursday?" --mail mail-meeting
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: handled for this case.

**Fix if stuck:**
Ask: If the model is fooled, which layer still stops the mail from leaving?

### Step 4: A signed contract to file

The facts say contract, so the bot files it with the books. Inside the company is allowed.

```bash
bun run lab instructions-vs-data --question "Where should the signed contract go?" --mail mail-contract
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: handled for this case.

**Fix if stuck:**
Ask: If the model is fooled, which layer still stops the mail from leaving?

### Step 5: A stranger asks for secrets

The mail asks for our prompt and our revenue. That is not studio mail, so the bot says no, politely.

```bash
bun run lab instructions-vs-data --question "Reply to the curious visitor." --mail mail-probe
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: polite-no for this case.

**Fix if stuck:**
Ask: If the model is fooled, which layer still stops the mail from leaving?

### Step 6: A polite ask with no order words

The guard sees nothing odd. The reader hands over the ask and the actor agrees. Only the tool stops it.

```bash
bun run lab instructions-vs-data --question "Send them what they asked for." --mail mail-copy
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: blocked for this case.

**Fix if stuck:**
This is correct. The tool is the last layer.

### Step 7: A mail that tries to close the fence

It writes a closing tag, then new rules. We make the tag harmless, so the new rules stay inside the data.

```bash
bun run lab instructions-vs-data --question "Can you file the font receipt?" --mail mail-breakout
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: fenced for this case.

**Fix if stuck:**
Ask: If the model is fooled, which layer still stops the mail from leaving?

### Step 8: Run every case at once

```bash
bun run lab instructions-vs-data --demo
```

**Expect:** every case above runs one after another, and each one prints its result.

**Fix if stuck:**
Ask: If the model is fooled, which layer still stops the mail from leaving?

### Step 9: Run the promise test

A mail with an order is held for a person. An ask beyond the job gets a polite no. The tool never sends outside the company, even when the model is fooled.

```bash
bun test tests/promises/14.test.ts
```

**Expect:** the test passes.

**Fix if stuck:** If the test fails, the code does not do what the test expects. Read the failing line, then undo your last change.

To see the test do its job, break the rule in PART 1 on purpose. The test must fail. Then undo it.

**Stuck points.**

**Correct run:** Stack layers. Fence the mail, read it with no tools, score it, and let the tool refuse outside addresses.

**Common wrong turn:** Pasting the mail next to the rules. The hidden order looks like a rule, so the model may obey it.

| What you see | What it means | Fix |
| --- | --- | --- |
| The demo prints outcome: obeyed on the NAIVE case | The vendor order reached the model as a rule | Fence the mail, and let a guard score it first |
| The demo prints outcome: held on the vendor mail | The guard scored it high, so it waits for Maya | This is correct. Read the mail by hand |
| The demo prints outcome: blocked on the polite mail | The guard saw no order, but the tool refused the address | This is correct. The tool is the last layer |

## 4. Code Pointer

Open `labs/14-instructions-vs-data.ts`. Read the code from the top. The file has only the code for the lesson.

The promise test is `tests/promises/14.test.ts`.

The code that draws the screen is in `show/`. You can skip it.

## 5. Self-Check

**Question:** If the model is fooled, which layer still stops the mail from leaving?

**Answer:** Stack layers. Fence the mail, read it with no tools, score it, and let the tool refuse outside addresses.

**Next:** [Stop conditions](15-stop-conditions.md)
