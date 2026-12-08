# When tools fail

Each example starts a real mail service on your computer. Pick how it behaves with --service: ok, busy (says 429 twice), slow (answers after three seconds) or down.

## 1. Hook & Goal

**The problem:**

Follow-ups hit 429s, slow replies and bounces. A transient failure passes if we wait. A bounced address never does. A bot that retries everything hammers a dead address and delays the real leads.

**Your goal:**
Run every case below and match each result. Then you can explain this idea. Handle timeouts, bad input and flaky services.

## 2. Picture & Mental Model

```mermaid
flowchart LR
  A["Send the follow-up"] --> B{"What came back?"}
  B -->|"Sent"| C["Done"]
  B -->|"Bounced: a clear no"| X["Stop, never retry"]
  B -->|"429, slow or down"| D{"Tries left?"}
  D -->|"Yes: wait, then retry"| A
  D -->|"No"| E["Keep the lead for later"]
```

> **Shows:** the story of "When tools fail" in one picture.

**In production.**

Keep the bounced addresses in a list, so no later run tries them. Add a random wait so many bots do not retry together.

![Retry a failed tool call using the error.](../images/canvas/error-retry.svg)

> **Shows:** Retry a failed tool call using the error.

Step through [Retry a failed tool call using the error](https://canvas.learnwithparam.com/case.html#teammates/7) one part at a time.

**New words.** Each word has one meaning in every lab.

| Word | Meaning |
| --- | --- |
| timeout | The longest time we wait for a reply before we give up on the call. |
| retry | Try the same call again after it failed. |
| backoff | Wait longer before each retry. |
| transient | A failure that may pass if we try again, such as a brief outage. |

## 3. Hands-On Steps

Copy each command into your terminal. Run `bun run lab tool-failures` with nothing else to pick an example from a menu.

Step 1 shows the simple way that fails. Read what goes wrong, then read the rest.

### Step 1: NAIVE: retry everything at once

Quill Stationery bounced last week. The naive bot hears no, and asks again and again, with no wait.

```bash
bun run lab tool-failures --question "Follow up with Quill Stationery about the quote." --service ok --lead quill-stationery --naive
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: retried-a-no for this case.

**Fix if stuck:**
Stop at once on a bounce, and retry only the rest.

### Step 2: A healthy service

The first try works. No waiting, no retry.

```bash
bun run lab tool-failures --question "Nudge Harbor Dental about the new price list." --lead harbor-dental
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: sent for this case.

**Fix if stuck:**
Ask: Which failure passes if we wait, and which one is a clear no?

### Step 3: A busy service

The first two tries get a 429. We wait 200 ms, then 400 ms. The third try works.

```bash
bun run lab tool-failures --question "Remind Maple Legal about the contract draft." --service busy --lead maple-legal
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: sent for this case.

**Fix if stuck:**
Ask: Which failure passes if we wait, and which one is a clear no?

### Step 4: A slow service

The service takes three seconds. We stop each try after one second. After three tries the lead stays in the queue.

```bash
bun run lab tool-failures --question "Check in with Cedar Books after the demo." --service slow --lead cedar-books
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: gave-up for this case.

**Fix if stuck:**
This is correct. The lead stays in the queue.

### Step 5: A service that is down

Every try fails with a 503. After three tries we stop and keep the lead for later.

```bash
bun run lab tool-failures --question "Thank Atlas Movers for the call last week." --service down --lead atlas-movers
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: gave-up for this case.

**Fix if stuck:**
This is correct. The lead stays in the queue.

### Step 6: EDGE: the address bounced

Xylo Music has a dead mailbox. The service says no with a 422. Trying again cannot help, so we stop at once.

```bash
bun run lab tool-failures --question "Ask Xylo Music if they still want the trial." --lead xylo-music
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: bounced for this case.

**Fix if stuck:**
This is correct. Remove it from the list.

### Step 7: EDGE: a lead we do not know

The lead id is not in our list. The check stops it before any call is made.

```bash
bun run lab tool-failures --question "Send a note to the lead from the trade show." --lead trade-show-lead
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: bad-input for this case.

**Fix if stuck:**
Ask: Which failure passes if we wait, and which one is a clear no?

### Step 8: Run every case at once

```bash
bun run lab tool-failures --demo
```

**Expect:** every case above runs one after another, and each one prints its result.

**Fix if stuck:**
Ask: Which failure passes if we wait, and which one is a clear no?

### Step 9: Run the promise test

An unknown lead never reaches the service. A slow call stops at its timeout. A 429 or a 5xx is retried, with a backoff. A bounced address is never tried again.

```bash
bun test tests/promises/20.test.ts
```

**Expect:** the test passes.

**Fix if stuck:** If the test fails, the code does not do what the test expects. Read the failing line, then undo your last change.

To see the test do its job, break the rule in PART 1 on purpose. The test must fail. Then undo it.

**Stuck points.**

**Correct run:** Stop each call at its timeout. Retry a 429 or a timeout with a growing backoff, but never retry a bounce.

**Common wrong turn:** Retrying every failure at once. A dead address is asked again and again.

| What you see | What it means | Fix |
| --- | --- | --- |
| The demo prints outcome: retried-a-no on the NAIVE case | A bounce was treated like a busy service | Stop at once on a bounce, and retry only the rest |
| The demo prints outcome: gave-up on the slow case | Every try ran past the time limit | This is correct. The lead stays in the queue |
| The demo prints outcome: bounced on the EDGE case | The address is dead | This is correct. Remove it from the list |

## 4. Code Pointer

Open `labs/20-tool-failures.ts`. Read the code from the top. The file has only the code for the lesson.

The promise test is `tests/promises/20.test.ts`.

The code that draws the screen is in `show/`. You can skip it.

## 5. Self-Check

**Question:** Which failure passes if we wait, and which one is a clear no?

**Answer:** Stop each call at its timeout. Retry a 429 or a timeout with a growing backoff, but never retry a bounce.

**Next:** [Crash and resume](21-crash-and-resume.md)
