# Handing work between bots

Each example sends one mail through a team of bots: inbox, expense and a reply writer. Each handoff passes it to the next bot in an envelope. Pick the mail with --mail, and change the hop limit with --limit.

## 1. Hook & Goal

**The problem:**

Two bots can each think the other should do the work. The message goes back and forth, and the sender gets no reply. A pasted chat log also loses the amount.

**Your goal:**
Run every case below and match each result. Then you can explain this idea. Pass work between bots with a hop limit that breaks loops.

## 2. Picture & Mental Model

```mermaid
flowchart LR
  A["Inbox bot reads the mail"] --> B["Expense bot files the receipt"]
  B --> C["Reply bot writes back"]
  C --> D{"Hops left?"}
  D -->|"Yes"| A
  D -->|"No"| X["Stop: hop limit"]
```

> **Shows:** the story of "Handing work between bots" in one picture.

**In production.**

Put the envelope on a queue, with its id, hop count and path. A loop breaker alerts Maya when a message is stopped. Keep the limit small. A lead that hands work down to bots is easy to stop. Bots that react to events, such as draft rejected, need the same hop count.

![Hand work over using the asker's access.](../images/canvas/handoff.svg)

> **Shows:** Hand work over using the asker's access.

Step through [Hand work over using the asker's access](https://canvas.learnwithparam.com/case.html#teammates/26) one part at a time.

**New words.** Each word has one meaning in every lab.

| Word | Meaning |
| --- | --- |
| handoff | One bot passes the work to another bot. |
| envelope | The wrapper around a message. It counts the hops and lists the bots it passed. |
| hop | One step where work passes from one bot or agent to another. |
| loop breaker | A rule that stops a message that keeps going round in circles. |

## 3. Hands-On Steps

Copy each command into your terminal. Run `bun run lab handoffs` with nothing else to pick an example from a menu.

Step 1 shows the simple way that fails. Read what goes wrong, then read the rest.

### Step 1: NAIVE: no envelope, no count

The expense bot and the reply bot pass the message back and forth until we cut it off.

```bash
bun run lab handoffs --question "File the receipt and reply to the sender." --mail mail-receipt --naive
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: looped for this case.

**Fix if stuck:**
Add an envelope with a hop count and a path.

### Step 2: NAIVE: a pasted chat log

The expense bot only gets the chat text. The amount from the font receipt never arrives.

```bash
bun run lab handoffs --question "File the receipt from FontShop." --mail mail-receipt --chat
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: lost for this case.

**Fix if stuck:**
Put the amount in a typed field of the envelope.

### Step 3: A receipt goes to the expense bot

The inbox bot sends it to the expense bot. The envelope carries 12.5 USD to the books.

```bash
bun run lab handoffs --question "File the receipt from FontShop." --mail mail-receipt
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: delivered for this case.

**Fix if stuck:**
Ask: How would a bot know it has seen this message before?

### Step 4: A reply goes to the reply bot

The inbox bot sends the contract mail to the reply bot, which writes the answer.

```bash
bun run lab handoffs --question "Reply to the client who sent the contract." --mail mail-contract
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: delivered for this case.

**Fix if stuck:**
Ask: How would a bot know it has seen this message before?

### Step 5: EDGE: two bots send it back and forth

The envelope sees the expense bot a second time and stops. A person gets the path.

```bash
bun run lab handoffs --question "File the receipt and reply to the sender." --mail mail-receipt
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: stopped for this case.

**Fix if stuck:**
Ask: How would a bot know it has seen this message before?

### Step 6: EDGE: a message that fits no bot

The inbox bot has no bot for a parking ticket, so a person gets it at once.

```bash
bun run lab handoffs --question "Please pay my parking ticket." --mail mail-probe
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: human for this case.

**Fix if stuck:**
Ask: How would a bot know it has seen this message before?

### Step 7: EDGE: the hop limit is tiny

The limit is zero hops. Even the first handoff is refused, though nothing is wrong.

```bash
bun run lab handoffs --question "File the receipt from FontShop." --mail mail-receipt --limit 0
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: stopped for this case.

**Fix if stuck:**
Ask: How would a bot know it has seen this message before?

### Step 8: Run every case at once

```bash
bun run lab handoffs --demo
```

**Expect:** every case above runs one after another, and each one prints its result.

**Fix if stuck:**
Ask: How would a bot know it has seen this message before?

### Step 9: Run the promise test

Every message travels in an envelope with the receipt and its amount. It stops at the hop limit, or when it meets a bot twice. Then a person gets it, with the list of bots it met.

```bash
bun test tests/promises/33.test.ts
```

**Expect:** the test passes.

**Fix if stuck:** If the test fails, the code does not do what the test expects. Read the failing line, then undo your last change.

To see the test do its job, break the rule in PART 1 on purpose. The test must fail. Then undo it.

**Stuck points.**

**Correct run:** Put each message in an envelope with the receipt and its amount. Stop it at the hop limit or a repeat, then send it to a person.

**Common wrong turn:** Passing messages with no count, or as a pasted chat log. The bots loop, or the amount is lost.

| What you see | What it means | Fix |
| --- | --- | --- |
| The demo prints outcome: looped on the NAIVE case | No envelope, so no count or path | Add an envelope with a hop count and a path |
| The demo prints outcome: lost on the chat log case | A pasted chat has no typed amount | Put the amount in a typed field of the envelope |
| The message is stopped at the limit | The hop limit was reached | Read the path, then fix the loop |
| A bot is met twice | The loop breaker fired | This is correct. A person gets the list of bots |

## 4. Code Pointer

Open `labs/33-handoffs.ts`. Read the code from the top. The file has only the code for the lesson.

The promise test is `tests/promises/33.test.ts`.

The code that draws the screen is in `show/`. You can skip it.

## 5. Self-Check

**Question:** How would a bot know it has seen this message before?

**Answer:** Put each message in an envelope with the receipt and its amount. Stop it at the hop limit or a repeat, then send it to a person.

**Next:** [Memory the bots share](34-shared-memory.md)
