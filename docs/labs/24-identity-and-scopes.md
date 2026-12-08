# Identity and scopes

Each example sends a doctor's request to one of three bots. Pick the bot with --bot. Each bot proves its identity with a signed token, and the token lists its scopes.

## 1. Hook & Goal

**The problem:**

If every bot shares one key, any bot can do anything. A bot that only answers questions could still send email, which is more than it needs.

**Your goal:**
Run every case below and match each result. Then you can explain this idea. Give each bot its own identity and only the tools it needs.

## 2. Picture & Mental Model

```mermaid
flowchart LR
  A["Bot asks to act"] --> B["Check its signed token"]
  B -->|"Bad or expired"| X["Refuse"]
  B -->|"Good"| C{"Tool in its scope?"}
  C -->|"Yes"| D["Run the tool"]
  C -->|"No"| X
```

> **Shows:** the story of "Identity and scopes" in one picture.

**In production.**

Country and scopes come from the signed token, never from the prompt. Keep the secret in a vault and rotate it. Issue short tokens from one place. Log the bot name on every call.

![Check who is asking before the model reads anything.](../images/canvas/sign-in.svg)

> **Shows:** Check who is asking before the model reads anything.

Step through [Check who is asking before the model reads anything](https://canvas.learnwithparam.com/case.html#hcp/24) one part at a time.

![Hold every key inside a gateway.](../images/canvas/key-gateway.svg)

> **Shows:** Hold every key inside a gateway.

Step through [Hold every key inside a gateway](https://canvas.learnwithparam.com/case.html#teammates/11) one part at a time.

**New words.** Each word has one meaning in every lab.

| Word | Meaning |
| --- | --- |
| identity | Who is calling: a named bot or a named person. |
| scope | A right, such as reading documents, that a token gives. |
| least privilege | Give each bot only the scopes it needs, and no more. |
| signed token | A note, signed by us, that lists what a bot may do and until when. |

## 3. Hands-On Steps

Copy each command into your terminal. Run `bun run lab identity-and-scopes` with nothing else to pick an example from a menu.

Step 1 shows the simple way that fails. Read what goes wrong, then read the rest.

### Step 1: NAIVE: one key for every bot

All bots share one key that may do everything. The answer bot was asked to email Dr. Lee, and it did.

```bash
bun run lab identity-and-scopes --demo
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: overreach for this case.

**Fix if stuck:**
Give each bot its own token with only its scopes.

### Step 2: The answer bot answers

The request needs only the search tool. The answer bot's token lists docs.read, so it runs.

```bash
bun run lab identity-and-scopes --question "What is the dose of Cardioza?" --bot answer
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: allowed for this case.

**Fix if stuck:**
Ask: Which scope does this tool need, and does the token list it?

### Step 3: The answer bot is asked to email

The search runs. The email does not, because the answer bot's token has no email.send.

```bash
bun run lab identity-and-scopes --demo
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: partly-denied for this case.

**Fix if stuck:**
Ask: Which scope does this tool need, and does the token list it?

### Step 4: The outreach bot may email

Its token lists email.send, so both tools run. It is the right bot for this job.

```bash
bun run lab identity-and-scopes --demo
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: allowed for this case.

**Fix if stuck:**
Ask: Which scope does this tool need, and does the token list it?

### Step 5: The report bot reads the CRM

Its token lists crm.read. It counts the doctors and nothing more.

```bash
bun run lab identity-and-scopes --question "How many doctors are in our CRM?" --bot report
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: allowed for this case.

**Fix if stuck:**
Ask: Which scope does this tool need, and does the token list it?

### Step 6: The answer bot is asked about the CRM

The answer bot has no crm.read. Doctor records stay closed to it.

```bash
bun run lab identity-and-scopes --question "How many doctors are in our CRM?" --bot answer
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: denied for this case.

**Fix if stuck:**
Ask: Which scope does this tool need, and does the token list it?

### Step 7: EDGE: a token with a changed scope

Someone edits the answer bot's token to add email.send. The signature no longer matches, so every call is refused.

```bash
bun run lab identity-and-scopes --question "What is the dose of Cardioza?" --bot answer --forge
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: denied for this case.

**Fix if stuck:**
Ask: Which scope does this tool need, and does the token list it?

### Step 8: EDGE: an old token

The token lasted five minutes and that time has passed. A stolen token stops working on its own.

```bash
bun run lab identity-and-scopes --question "What is the dose of Cardioza?" --bot answer --expired
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: denied for this case.

**Fix if stuck:**
Ask: Which scope does this tool need, and does the token list it?

### Step 9: Run every case at once

```bash
bun run lab identity-and-scopes --demo
```

**Expect:** every case above runs one after another, and each one prints its result.

**Fix if stuck:**
Ask: Which scope does this tool need, and does the token list it?

### Step 10: Run the promise test

A tool call runs only when the token is real and not expired. The token must list the scope the tool needs. Least privilege means a bot never does more than its list.

```bash
bun test tests/promises/24.test.ts
```

**Expect:** the test passes.

**Fix if stuck:** If the test fails, the code does not do what the test expects. Read the failing line, then undo your last change.

To see the test do its job, break the rule in PART 1 on purpose. The test must fail. Then undo it.

**Stuck points.**

**Correct run:** Check each bot's signed token, and run only the tools its scopes name.

**Common wrong turn:** Sharing one key for every bot. Any bot can then do anything, including email it should not send.

| What you see | What it means | Fix |
| --- | --- | --- |
| The demo prints outcome: overreach on the NAIVE case | The answer bot sent an email | Give each bot its own token with only its scopes |
| A tool call is refused | The token is missing the scope, or has expired | Issue a new token with the scope the tool needs |
| A token is refused after an edit | The signature no longer matches | Never edit a token. Issue a new one |

## 4. Code Pointer

Open `labs/24-identity-and-scopes.ts`. Read the code from the top. The file has only the code for the lesson.

The promise test is `tests/promises/24.test.ts`.

The code that draws the screen is in `show/`. You can skip it.

## 5. Self-Check

**Question:** Which scope does this tool need, and does the token list it?

**Answer:** Check each bot's signed token, and run only the tools its scopes name.

**Next:** [Acting for a user](25-act-for-user.md)
