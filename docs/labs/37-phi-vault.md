# Private data in a vault

Each example saves a case record for a doctor's note. The vault swaps each real value for a token, such as [SSN-1]. The model never reads the real private data. Pick who looks at the record with --role: reviewer or agent.

## 1. Hook & Goal

**The problem:**

A fixed mask hides the data from the model, but it also hides it from the reviewer. Nobody can get the value back.

**Your goal:**
Run every case below and match each result. Then you can explain this idea. Swap private data for tokens that only a reviewer can reverse.

## 2. Picture & Mental Model

```mermaid
flowchart LR
  A["Note with a real name"] --> B["Swap the name for a token"]
  B --> C["Model sees only the token"]
  C --> D{"Reviewer approves?"}
  D -->|"Yes"| E["Vault puts the name back"]
  D -->|"No"| F["Token stays"]
```

> **Shows:** the story of "Private data in a vault" in one picture.

**In production.**

Keep the vault in an encrypted store with its own access list. Let your identity system say who is a reviewer. Never log the real values.

![Hide patient details from the model with a vault.](../images/canvas/vault.svg)

> **Shows:** Hide patient details from the model with a vault.

Step through [Hide patient details from the model with a vault](https://canvas.learnwithparam.com/case.html#hcp/28) one part at a time.

![Prove that no patient name reaches the model.](../images/canvas/phi-proof.svg)

> **Shows:** Prove that no patient name reaches the model.

Step through [Prove that no patient name reaches the model](https://canvas.learnwithparam.com/case.html#hcp/29) one part at a time.

**New words.** Each word has one meaning in every lab.

| Word | Meaning |
| --- | --- |
| token | A short label, such as [SSN] or [SSN-1], that stands in for a private value. |
| vault | The place that keeps the real values behind the tokens. |
| role | What a person is allowed to do, such as review a record. |
| audit log | A list of every try, allowed or refused. |

## 3. Hands-On Steps

Copy each command into your terminal. Run `bun run lab phi-vault` with nothing else to pick an example from a menu.

Step 1 shows the simple way that fails. Read what goes wrong, then read the rest.

### Step 1: NAIVE: a fixed mask

The reviewer opens the record. It says [SSN], and the real number is gone for good.

```bash
bun run lab phi-vault --demo
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: lost for this case.

**Fix if stuck:**
Use a numbered token, such as [SSN-1], and keep the vault.

### Step 2: A reviewer opens the record

The model read [SSN-1]. The reviewer sees the real number, and the audit file has one line.

```bash
bun run lab phi-vault --demo
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: revealed for this case.

**Fix if stuck:**
Ask: How can the reviewer tell two different numbers apart?

### Step 3: An agent opens the record

An agent is not a reviewer. The record keeps its tokens, and the refused try is in the audit file.

```bash
bun run lab phi-vault --demo
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: hidden for this case.

**Fix if stuck:**
Ask: How can the reviewer tell two different numbers apart?

### Step 4: EDGE: the same number twice

The SSN is in the note two times. Both get [SSN-1], and the phone gets its own token.

```bash
bun run lab phi-vault --demo
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: hidden for this case.

**Fix if stuck:**
Ask: How can the reviewer tell two different numbers apart?

### Step 5: Run every case at once

```bash
bun run lab phi-vault --demo
```

**Expect:** every case above runs one after another, and each one prints its result.

**Fix if stuck:**
Ask: How can the reviewer tell two different numbers apart?

### Step 6: Run the promise test

The model sees tokens only. The same value has the same token. Only a reviewer sees real values, and every try is in the audit log.

```bash
bun test tests/promises/37.test.ts
```

**Expect:** the test passes.

**Fix if stuck:** If the test fails, the code does not do what the test expects. Read the failing line, then undo your last change.

To see the test do its job, break the rule in PART 1 on purpose. The test must fail. Then undo it.

**Stuck points.**

**Correct run:** The model sees tokens only. A reviewer can turn a token back into its value, and every try is logged.

**Common wrong turn:** A fixed mask, such as [SSN] for every number. The reviewer cannot get the value back.

| What you see | What it means | Fix |
| --- | --- | --- |
| The demo prints outcome: lost on the NAIVE case | The fixed mask hid the value for good | Use a numbered token, such as [SSN-1], and keep the vault |
| The reply shows only tokens | The vault hid the real values from the agent | This is correct. The agent must not see values |
| A reviewer sees a real value | The role is reviewer | This is correct. Check the audit log for the reviewer |

## 4. Code Pointer

Open `labs/37-phi-vault.ts`. Read the code from the top. The file has only the code for the lesson.

The promise test is `tests/promises/37.test.ts`.

The code that draws the screen is in `show/`. You can skip it.

## 5. Self-Check

**Question:** How can the reviewer tell two different numbers apart?

**Answer:** The model sees tokens only. A reviewer can turn a token back into its value, and every try is logged.

**Next:** [The claim checker](38-fact-checker.md)
