# Which model answers

Each example has a small and a strong model. The small one sorts 500 emails. Then it drafts a reply, and our code checks it. Small first, then strong, is a cascade. Set --small and --big to ok, nocite or invent, and pick the email with --mail.

## 1. Hook & Goal

**The problem:**

The strong model costs ten times more. Using it for all 500 emails wastes money. Using the small one alone can put a wrong total in a contract reply.

**Your goal:**
Run every case below and match each result. Then you can explain this idea. Use a cheap model for easy jobs, a strong one for hard jobs, and cache repeats.

## 2. Picture & Mental Model

```mermaid
flowchart LR
  A["500 emails"] --> B["Small model sorts them"]
  B --> C["Small model drafts the reply"]
  C --> E{"Check passes?"}
  E -->|"No, twice"| D["Strong model drafts it"]
  E -->|"Yes"| F["Send"]
  D --> F
```

> **Shows:** the story of "Which model answers" in one picture.

**In production.**

Route the sorting to the small model, and check each draft in code. After two failed small tries, route the job to the strong model. Log which tier answered.

![Route each call to the right model.](../images/canvas/model-routing.svg)

> **Shows:** Route each call to the right model.

Step through [Route each call to the right model](https://canvas.learnwithparam.com/case.html#teammates/15) one part at a time.

**New words.** Each word has one meaning in every lab.

| Word | Meaning |
| --- | --- |
| route | Pick which model or helper handles a request. |
| cascade | Try the cheap model first, and use a stronger one only if the answer fails the check. |
| check | A rule in plain code that a draft must pass before it goes out. |

## 3. Hands-On Steps

Copy each command into your terminal. Run `bun run lab model-routing` with nothing else to pick an example from a menu.

Step 1 shows the simple way that fails. Read what goes wrong, then read the rest.

### Step 1: NAIVE: always the strong model

All 500 emails and the Acme reply go to the strong model, and nobody checks the reply. It works, but it costs ten times more than it needs to.

```bash
bun run lab model-routing --question "Sort the week's 500 emails and reply to Acme" --mail mail-contract --naive
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: always-big for this case.

**Fix if stuck:**
Try the small model first, then check its answer.

### Step 2: The small model is good enough

Sam asks to move a call. The small reply is polite, signed and has no amounts to check. It is sent as it is.

```bash
bun run lab model-routing --question "Reply to Sam about moving the call to Thursday" --mail mail-meeting
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: small for this case.

**Fix if stuck:**
This is correct. The check named the problem, and the retry passed.

### Step 3: The small model forgets the total

The Acme reply leaves out the 18000 total. The check names the problem, the small model tries again, and the second try passes.

```bash
bun run lab model-routing --question "Reply to the signed Acme contract" --mail mail-contract --small nocite
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: small-retry for this case.

**Fix if stuck:**
This is correct. The check named the problem, and the retry passed.

### Step 4: EDGE: the small model invents a total

It writes 19000 each time. The check catches it in code, twice. Like a junior who fails twice, the job moves up to the strong model.

```bash
bun run lab model-routing --question "Confirm the Acme total in the reply" --mail mail-contract --small invent
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: big for this case.

**Fix if stuck:**
Ask: Which answers need the strong model, and how would we know?

### Step 5: EDGE: every model fails

Neither the small nor the strong model passes the check. We send nothing, and Maya looks at it.

```bash
bun run lab model-routing --question "Draft the contract thank-you for Maya" --mail mail-contract --small invent --big invent
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: refused for this case.

**Fix if stuck:**
Ask: Which answers need the strong model, and how would we know?

### Step 6: Run every case at once

```bash
bun run lab model-routing --demo
```

**Expect:** every case above runs one after another, and each one prints its result.

**Fix if stuck:**
Ask: Which answers need the strong model, and how would we know?

### Step 7: Run the promise test

The small model goes first, and a reply that fails the check is never sent. A small model that fails twice moves the job up. If the strong model fails too, nothing is sent.

```bash
bun test tests/promises/23.test.ts
```

**Expect:** the test passes.

**Fix if stuck:** If the test fails, the code does not do what the test expects. Read the failing line, then undo your last change.

To see the test do its job, break the rule in PART 1 on purpose. The test must fail. Then undo it.

**Stuck points.**

**Correct run:** The small model drafts first and gets a second try. Only two failed checks send the job to the strong model.

**Common wrong turn:** Always using the strong model. It works, but it costs about ten times more than it needs.

| What you see | What it means | Fix |
| --- | --- | --- |
| The demo prints outcome: always-big on the NAIVE case | The strong model answered every question | Try the small model first, then check its answer |
| The demo prints outcome: small-retry | The first small draft failed the check | This is correct. The check named the problem, and the retry passed |
| Nothing is sent after both fail | Neither answer passed the check | This is correct. A person should decide |

## 4. Code Pointer

Open `labs/23-model-routing.ts`. Read the code from the top. The file has only the code for the lesson.

The promise test is `tests/promises/23.test.ts`.

The code that draws the screen is in `show/`. You can skip it.

## 5. Self-Check

**Question:** Which answers need the strong model, and how would we know?

**Answer:** The small model drafts first and gets a second try. Only two failed checks send the job to the strong model.

**Next:** [Identity and scopes](24-identity-and-scopes.md)
