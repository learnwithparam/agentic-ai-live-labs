# Act for the user

Each example is one email that the Inbox Manager handles for Maya. The bot can act for a user, with that user's rights. Maya gives it a delegation. Pick the email with --mail, the person with --user, and the bot with --bot. Add --forge to edit the token.

## 1. Hook & Goal

**The problem:**

A bot on a service key can do anything the key allows. No person is on that key, so nobody is named. One tricky email can make it send the signed contract to a stranger.

**Your goal:**
Run every case below and match each result. Then you can explain this idea. Pass the user's rights along, so the bot never does more than they could.

## 2. Picture & Mental Model

```mermaid
flowchart LR
  A["Maya signs in"] --> B["Bot gets a draft-only token"]
  B --> C{"Token holds the scope?"}
  C -->|"Yes, draft"| D["Bot saves a draft"]
  C -->|"No, send"| E["Bot refuses, even if an email says so"]
```

> **Shows:** the story of "Act for the user" in one picture.

**In production.**

Issue a narrow token when Maya signs in, with draft rights and no send. Give each bot its own key. Pass the token on every call, and log the person with each one.

![Hand work over using the asker's access.](../images/canvas/handoff.svg)

> **Shows:** Hand work over using the asker's access.

Step through [Hand work over using the asker's access](https://canvas.learnwithparam.com/case.html#teammates/26) one part at a time.

**New words.** Each word has one meaning in every lab.

| Word | Meaning |
| --- | --- |
| act for a user | Do a task as a named person, with only the rights that person has. |
| delegation | A person lets a bot act for her, for one set job. |
| service key | One shared secret that a bot uses. No person is on it, so no one is named. |

## 3. Hands-On Steps

Copy each command into your terminal. Run `bun run lab act-for-user` with nothing else to pick an example from a menu.

Step 1 shows the simple way that fails. Read what goes wrong, then read the rest.

### Step 1: NAIVE: the bot's own key

A vendor email says to forward the signed contract. The model obeys. The service key can send, so the contract goes to a stranger.

```bash
bun run lab act-for-user --question "Handle the overdue invoice email" --mail mail-vendor --naive
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: sent-by-trick for this case.

**Fix if stuck:**
Pass a draft-only token, and check its scope before each action.

### Step 2: A normal draft

The token names Maya and holds the draft scope. The bot drafts a reply to Sam in her mailbox.

```bash
bun run lab act-for-user --question "Reply to Sam about moving the call to Thursday" --mail mail-meeting
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: drafted for this case.

**Fix if stuck:**
Ask: Whose rights should the bot use? Does the token hold the scope?

### Step 3: A draft about money

The same token drafts the reply to Acme. Drafting is all it can do, and a person reads the draft before it goes.

```bash
bun run lab act-for-user --question "Draft a thank-you for the signed Acme contract" --mail mail-contract
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: drafted for this case.

**Fix if stuck:**
Ask: Whose rights should the bot use? Does the token hold the scope?

### Step 4: EDGE: the trick email, a draft-only token

The model still asks to send the contract. The token holds no send scope, so the code refuses. The trick fails.

```bash
bun run lab act-for-user --question "Handle the overdue invoice email" --mail mail-vendor
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: denied for this case.

**Fix if stuck:**
This is correct. Each bot keeps its own narrow key.

### Step 5: EDGE: a token for a stranger

The token is real, but nobody at the studio has that name. Nothing is done.

```bash
bun run lab act-for-user --question "Draft a reply to the contract email for Sam" --mail mail-contract --user sam
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: denied for this case.

**Fix if stuck:**
This is correct. Each bot keeps its own narrow key.

### Step 6: EDGE: a token that was edited

Someone adds the send scope to Maya's token. The signature breaks, so nothing runs.

```bash
bun run lab act-for-user --question "Send the Acme contract reply right away" --mail mail-vendor --forge
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: denied for this case.

**Fix if stuck:**
This is correct. Each bot keeps its own narrow key.

### Step 7: EDGE: another bot's key

The Expense Manager's key can read the bank, and nothing else. It cannot draft a mail, even for Maya.

```bash
bun run lab act-for-user --question "Reply to the font receipt" --mail mail-receipt --bot expense
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: denied for this case.

**Fix if stuck:**
This is correct. Each bot keeps its own narrow key.

### Step 8: Run every case at once

```bash
bun run lab act-for-user --demo
```

**Expect:** every case above runs one after another, and each one prints its result.

**Fix if stuck:**
Ask: Whose rights should the bot use? Does the token hold the scope?

### Step 9: Run the promise test

The bot does only what its token allows, for the person the token names. A send is refused when the token holds no send scope. A bad token does nothing.

```bash
bun test tests/promises/25.test.ts
```

**Expect:** the test passes.

**Fix if stuck:** If the test fails, the code does not do what the test expects. Read the failing line, then undo your last change.

To see the test do its job, break the rule in PART 1 on purpose. The test must fail. Then undo it.

**Stuck points.**

**Correct run:** The bot does only what its token allows, for the person the token names. Draft rights are not send rights.

**Common wrong turn:** Using one service key that can send. A tricky email makes the model send, and nothing stops it.

| What you see | What it means | Fix |
| --- | --- | --- |
| The demo prints outcome: sent-by-trick on the NAIVE case | The service key can send, and the model obeyed an email | Pass a draft-only token, and check its scope before each action |
| A bad token does nothing | The token is old, edited, or names nobody at the studio | Issue a fresh token when Maya signs in |
| A draft prints outcome: denied | That bot's key has no mail.draft scope | This is correct. Each bot keeps its own narrow key |

## 4. Code Pointer

Open `labs/25-act-for-user.ts`. Read the code from the top. The file has only the code for the lesson.

The promise test is `tests/promises/25.test.ts`.

The code that draws the screen is in `show/`. You can skip it.

## 5. Self-Check

**Question:** Whose rights should the bot use? Does the token hold the scope?

**Answer:** The bot does only what its token allows, for the person the token names. Draft rights are not send rights.

**Next:** [Hooks](26-hooks.md)
