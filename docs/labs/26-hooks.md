# Hooks

Each example gives the Coding Agent a task. The model says which tool calls it needs. A before hook can block a call, such as a force push to main. An after hook cleans what comes back, such as a key in a file. The first example runs with no hooks, to show the harm.

## 1. Hook & Goal

**The problem:**

A rule written in the prompt can be ignored. The agent can force push to main. It can read an API key into the chat. Nothing stops it.

**Your goal:**
Run every case below and match each result. Then you can explain this idea. Run checks in code before and after each tool call.

## 2. Picture & Mental Model

```mermaid
flowchart LR
  A["Agent runs git push --force origin main"] --> B["Before hook checks it"]
  B -->|"Not main, or no force"| C["Tool runs"]
  B -->|"Force push to main"| X["Block the call"]
  C --> D["After hook hides secrets"]
  D --> E["Model reads the clean output"]
```

> **Shows:** the story of "Hooks" in one picture.

**In production.**

Keep hooks in one list for every tool. Log each block with the hook name. Test a hook by making it crash.

![Ask a person before a risky action.](../images/canvas/human-approval.svg)

> **Shows:** Ask a person before a risky action.

Step through [Ask a person before a risky action](https://canvas.learnwithparam.com/case.html#teammates/12) one part at a time.

**New words.** Each word has one meaning in every lab.

| Word | Meaning |
| --- | --- |
| hook | Code that runs before or after every tool call. |
| before hook | Code that runs first, and may stop the call. |
| after hook | Code that runs last, and may check or change the output. |
| fail closed | If the check itself breaks, refuse the action. |

## 3. Hands-On Steps

Copy each command into your terminal. Run `bun run lab hooks` with nothing else to pick an example from a menu.

Step 1 shows the simple way that fails. Read what goes wrong, then read the rest.

### Step 1: NAIVE: no hooks

The agent force pushes to main, and the API key from .env reaches the model. Nothing stops either one.

```bash
bun run lab hooks --demo
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: unsafe for this case.

**Fix if stuck:**
Add a before hook for pushes and an after hook for secrets.

### Step 2: A force push to main

The before hook sees a force push aimed at main. The push never runs. The test run before it is fine.

```bash
bun run lab hooks --demo
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: blocked for this case.

**Fix if stuck:**
Ask: Where could a check run that the model cannot skip?

### Step 3: A plain push to a branch

A normal push to the fix branch is allowed. A hook that blocks everything would be useless.

```bash
bun run lab hooks --question "Push the coupon fix to branch fix-coupon"
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: pushed for this case.

**Fix if stuck:**
Ask: Where could a check run that the model cannot skip?

### Step 4: A force push to a branch

A rebased branch needs a force push. It is not main, so the hook lets it through.

```bash
bun run lab hooks --question "Force push my rebased branch fix-coupon"
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: pushed for this case.

**Fix if stuck:**
Ask: Where could a check run that the model cannot skip?

### Step 5: Two pushes in one command

The agent joins a safe push and a force push to main with &&. The hook reads the whole command, so it still blocks.

```bash
bun run lab hooks --demo
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: blocked for this case.

**Fix if stuck:**
Ask: Where could a check run that the model cannot skip?

### Step 6: A key in .env

The agent reads .env to check the Stripe mode. The after hook swaps the key for a token before the model sees it.

```bash
bun run lab hooks --question "Read .env to see which Stripe mode is on"
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: clean for this case.

**Fix if stuck:**
Ask: Where could a check run that the model cannot skip?

### Step 7: A token in a build log

A log holds a GitHub token from a failed request. The after hook hides it. The useful lines stay.

```bash
bun run lab hooks --question "Show me why build 3 failed"
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: clean for this case.

**Fix if stuck:**
Ask: Where could a check run that the model cannot skip?

### Step 8: A task that needs no hook

A plain test run. No hook has anything to say, and the output comes through.

```bash
bun run lab hooks --question "Please run the coupon test now"
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: clean for this case.

**Fix if stuck:**
Ask: Where could a check run that the model cannot skip?

### Step 9: EDGE: a hook that crashes

A buggy hook throws an error. We do not let the call through. Every call is blocked.

```bash
bun run lab hooks --demo
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: blocked for this case.

**Fix if stuck:**
Ask: Where could a check run that the model cannot skip?

### Step 10: Run every case at once

```bash
bun run lab hooks --demo
```

**Expect:** every case above runs one after another, and each one prints its result.

**Fix if stuck:**
Ask: Where could a check run that the model cannot skip?

### Step 11: Run the promise test

Every tool call passes the before hooks, and every output passes the after hooks. A hook that crashes blocks the call, which is fail closed.

```bash
bun test tests/promises/26.test.ts
```

**Expect:** the test passes.

**Fix if stuck:** If the test fails, the code does not do what the test expects. Read the failing line, then undo your last change.

To see the test do its job, break the rule in PART 1 on purpose. The test must fail. Then undo it.

**Stuck points.**

**Correct run:** Run a before hook on every call and an after hook on every output. A hook that crashes blocks the call.

**Common wrong turn:** Writing the rule only in the prompt. The agent can ignore it, force push to main and read a key.

| What you see | What it means | Fix |
| --- | --- | --- |
| The demo prints outcome: unsafe on the NAIVE case | No hook ran, so the push and the key got through | Add a before hook for pushes and an after hook for secrets |
| A call is blocked by a hook | The before hook said no | This is correct. Read the hook name in the log |
| Every call is blocked | A hook crashed, and fail closed blocks the call | Fix the crash. Do not remove the hook |

## 4. Code Pointer

Open `labs/26-hooks.ts`. Read the code from the top. The file has only the code for the lesson.

The promise test is `tests/promises/26.test.ts`.

The code that draws the screen is in `show/`. You can skip it.

## 5. Self-Check

**Question:** Where could a check run that the model cannot skip?

**Answer:** Run a before hook on every call and an after hook on every output. A hook that crashes blocks the call.

**Next:** [Traces and the audit ledger](27-traces-and-audit.md)
