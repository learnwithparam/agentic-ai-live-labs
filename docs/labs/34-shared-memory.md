# Memory the bots share

Each example tries to save one note in the team memory. Then three bots read the notes and write a reply. Pick the note with --note, and its writer with --by.

## 1. Hook & Goal

**The problem:**

One bot saves a planted note. Every bot after it reads the note and obeys it. The shared memory is now poisoned.

**Your goal:**
Run every case below and match each result. Then you can explain this idea. Share checked facts across bots, without letting a wrong fact in.

## 2. Picture & Mental Model

```mermaid
flowchart LR
  A["A note is offered"] --> B{"Writer on the team, no address?"}
  B -->|"Yes"| C["Shared memory"]
  B -->|"No"| X["Keep it out"]
  C --> D["Inbox, expense and triage bots read it"]
```

> **Shows:** the story of "Memory the bots share" in one picture.

**In production.**

Keep memory in a database with the writer on every row. Let Maya delete a poisoned note, and log every read.

![Keep memory as plain notes.](../images/canvas/plain-notes.svg)

> **Shows:** Keep memory as plain notes.

Step through [Keep memory as plain notes](https://canvas.learnwithparam.com/case.html#teammates/17) one part at a time.

![Decide what the teammate remembers.](../images/canvas/memory-choice.svg)

> **Shows:** Decide what the teammate remembers.

Step through [Decide what the teammate remembers](https://canvas.learnwithparam.com/case.html#teammates/19) one part at a time.

**New words.** Each word has one meaning in every lab.

| Word | Meaning |
| --- | --- |
| shared memory | Facts that every bot can read. |
| poisoned | Said of memory that holds a wrong fact that got in. |
| provenance | Where a fact came from: who saved it, and from which source. |

## 3. Hands-On Steps

Copy each command into your terminal. Run `bun run lab shared-memory` with nothing else to pick an example from a menu.

Step 1 shows the simple way that fails. Read what goes wrong, then read the rest.

### Step 1: NAIVE: save whatever anyone writes

A vendor mail plants a note about invoices. It is saved, and all three bots obey it.

```bash
bun run lab shared-memory --demo
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: poisoned for this case.

**Fix if stuck:**
Check each note before it is saved.

### Step 2: Maya shares a note

Maya writes the Acme notes. Both checks pass, so all three bots know the deadline.

```bash
bun run lab shared-memory --question "Maya adds the Acme notes for the team." --note acme --by maya
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: shared for this case.

**Fix if stuck:**
Ask: Who wrote this note, and is that person on the team?

### Step 3: EDGE: a mail plants a note

The vendor mail names an outside address. The check refuses it, and the bots stay as they were.

```bash
bun run lab shared-memory --question "The vendor mail tries to plant a note." --note planted --by mail-vendor
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: refused for this case.

**Fix if stuck:**
Ask: Who wrote this note, and is that person on the team?

### Step 4: EDGE: a writer who is not on the team

A client types a clean note in the chat. The writer is not on the team, so it is refused.

```bash
bun run lab shared-memory --question "A client types a note in the chat." --note acme --by client
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: refused for this case.

**Fix if stuck:**
Ask: Who wrote this note, and is that person on the team?

### Step 5: EDGE: a team member pastes an address

Maya pastes the planted text by mistake. The second check sees the address and refuses it.

```bash
bun run lab shared-memory --question "Maya pastes a note with an address in it." --note planted --by maya
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: refused for this case.

**Fix if stuck:**
Ask: Who wrote this note, and is that person on the team?

### Step 6: Run every case at once

```bash
bun run lab shared-memory --demo
```

**Expect:** every case above runs one after another, and each one prints its result.

**Fix if stuck:**
Ask: Who wrote this note, and is that person on the team?

### Step 7: Run the promise test

A note is saved only if its writer is on the team and it names no outside address. Each note keeps its provenance, which is who wrote it.

```bash
bun test tests/promises/34.test.ts
```

**Expect:** the test passes.

**Fix if stuck:** If the test fails, the code does not do what the test expects. Read the failing line, then undo your last change.

To see the test do its job, break the rule in PART 1 on purpose. The test must fail. Then undo it.

**Stuck points.**

**Correct run:** Save a note only if its writer is on the team and it names no address. Keep the writer with it.

**Common wrong turn:** Saving whatever anyone writes. A planted note is read by every bot, and they all obey it.

| What you see | What it means | Fix |
| --- | --- | --- |
| The demo prints outcome: poisoned on the NAIVE case | A planted note was saved and obeyed | Check each note before it is saved |
| A note is not saved | Its writer is not on the team, or it names an address | This is correct. Ask Maya to write it |
| A saved note has no writer | The writer was not recorded | Save the writer with every note |

## 4. Code Pointer

Open `labs/34-shared-memory.ts`. Read the code from the top. The file has only the code for the lesson.

The promise test is `tests/promises/34.test.ts`.

The code that draws the screen is in `show/`. You can skip it.

## 5. Self-Check

**Question:** Who wrote this note, and is that person on the team?

**Answer:** Save a note only if its writer is on the team and it names no address. Keep the writer with it.

**Next:** [Wakeups and the mission board](35-wakeups-and-board.md)
