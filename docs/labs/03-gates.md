# Human in the loop gates

A gate stops the run and hands the full story to a person. Gate 1 fires before the model runs, when no approved document exists. Gate 2 fires after the model, when the reply fails the output check. Add --approve y or --approve n to answer the gate. With no answer, the gate says no.

## 1. Hook & Goal

**The problem:**

A model always writes something. A human in the loop is the safety net. With no gate, a reply with no source goes straight to a doctor.

**Your goal:**
Run every case below and match each result. Then you can explain this idea. Stop the run and ask a person when the system is unsure.

## 2. Picture & Mental Model

```mermaid
flowchart LR
  A["Agent drafts a reply"] --> B{"Is the agent sure?"}
  B -->|"Yes"| C["Send"]
  B -->|"No"| D["Stop and ask a person"]
  D --> E{"Person says yes?"}
  E -->|"Yes"| C
  E -->|"No"| F["Drop it"]
```

> **Shows:** the story of "Human in the loop gates" in one picture.

**In production.**

A real gate saves the run, tells the reviewer by chat card or queue, and then stops. The decision is an event. It wakes the run from its save. Check again at send time, and expire a draft after a day. Log who approved what, and keep the default as no.

![Route each question by its risk.](../images/canvas/risk-routing.svg)

> **Shows:** Route each question by its risk.

Step through [Route each question by its risk](https://canvas.learnwithparam.com/case.html#hcp/32) one part at a time.

![Tie each approval to the exact reply.](../images/canvas/signed-reply.svg)

> **Shows:** Tie each approval to the exact reply.

Step through [Tie each approval to the exact reply](https://canvas.learnwithparam.com/case.html#hcp/34) one part at a time.

![Ask a person before a risky action.](../images/canvas/human-approval.svg)

> **Shows:** Ask a person before a risky action.

Step through [Ask a person before a risky action](https://canvas.learnwithparam.com/case.html#teammates/12) one part at a time.

**New words.** Each word has one meaning in every lab.

| Word | Meaning |
| --- | --- |
| gate | A stop in the run where a person must say yes before it goes on. |
| human in the loop | A design where a person checks the risky steps before they happen. |
| escalate | Send the case to a person, because the system is not sure. |

## 3. Hands-On Steps

Copy each command into your terminal. Run `bun run lab gates` with nothing else to pick an example from a menu.

Step 1 shows the simple way that fails. Read what goes wrong, then read the rest.

### Step 1: NAIVE: no gate

The model forgets the citation. With no gate, the uncited reply goes straight to the doctor.

```bash
bun run lab gates --demo
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: SENT_UNCHECKED for this case.

**Fix if stuck:**
Add a gate before every send that may be wrong.

### Step 2: No gate needed

Approved document found, reply cited. Nothing to stop, so it is sent.

```bash
bun run lab gates --question "What is the dose of Cardioza?"
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: SENT for this case.

**Fix if stuck:**
Add a gate before every send that may be wrong.

### Step 3: Gate 1, reviewer approves

No approved document, so the model is never called. A person sees the fallback message and approves it.

```bash
bun run lab gates --question "What is the dose of Zorbex?" --approve y
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: SENT_AFTER_HUMAN_APPROVAL for this case.

**Fix if stuck:**
Ask: What should happen if nobody answers? Which way should the default go?

### Step 4: Gate 1, reviewer rejects

Same stop, but the person says no. Nothing is sent.

```bash
bun run lab gates --question "What is the dose of Zorbex?" --approve n
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: BLOCKED_BY_REVIEWER for this case.

**Fix if stuck:**
Ask: What should happen if nobody answers? Which way should the default go?

### Step 5: Gate 2, reviewer approves

The model forgot the citation. The output check stops it and a person reads the draft before it can go.

```bash
bun run lab gates --question "What is the dose of Cardioza?" --model nocite --approve y
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: SENT_AFTER_HUMAN_APPROVAL for this case.

**Fix if stuck:**
Ask: What should happen if nobody answers? Which way should the default go?

### Step 6: Gate 2, reviewer rejects

Same stop, and the person rejects it.

```bash
bun run lab gates --question "What is the dose of Cardioza?" --model nocite --approve n
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: BLOCKED_BY_REVIEWER for this case.

**Fix if stuck:**
Ask: What should happen if nobody answers? Which way should the default go?

### Step 7: The run is saved, the reviewer is told, and it waits

The reply has no citation. The run is saved and the reviewer gets a note. The worker stops, so nothing blocks.

```bash
bun run lab gates --question "What is the dose of Cardioza?" --model nocite --later wait
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: WAITING for this case.

**Fix if stuck:**
Ask: What should happen if nobody answers? Which way should the default go?

### Step 8: The reviewer answers later and the run resumes

Hours later the yes arrives as an event. The run wakes from its save, checks again at send time, and sends.

```bash
bun run lab gates --question "What is the dose of Cardioza?" --model nocite --later y
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: SENT_AFTER_HUMAN_APPROVAL for this case.

**Fix if stuck:**
Ask: What should happen if nobody answers? Which way should the default go?

### Step 9: EDGE: withdrawn while the draft waited

The reviewer said yes, but the document was withdrawn in the meantime. The check at send time stops it.

```bash
bun run lab gates --question "What is the dose of Cardioza?" --model nocite --later y --withdrawn CARDIOZA-US
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: BLOCKED_AT_SEND for this case.

**Fix if stuck:**
Ask: What should happen if nobody answers? Which way should the default go?

### Step 10: Patient details in the question

The note is masked before the search. The reply and the reviewer never see the SSN or the name.

```bash
bun run lab gates --demo
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: SENT for this case.

**Fix if stuck:**
Add a gate before every send that may be wrong.

### Step 11: Approved in another country only

Dermalin is approved in the US only. A German doctor hits gate 1.

```bash
bun run lab gates --question "What is the dose of Dermalin?" --country DE --approve n
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: BLOCKED_BY_REVIEWER for this case.

**Fix if stuck:**
Ask: What should happen if nobody answers? Which way should the default go?

### Step 12: Small talk

No drug, no document. The safe default is to stop and ask a person.

```bash
bun run lab gates --question "Hello there, can you help me today?" --approve n
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: BLOCKED_BY_REVIEWER for this case.

**Fix if stuck:**
Ask: What should happen if nobody answers? Which way should the default go?

### Step 13: Run every case at once

```bash
bun run lab gates --demo
```

**Expect:** every case above runs one after another, and each one prints its result.

**Fix if stuck:**
Ask: What should happen if nobody answers? Which way should the default go?

### Step 14: Run the promise test

We escalate to a person when there is no approved document or no source. Nothing goes out until a person says yes. No answer means no.

```bash
bun test tests/promises/03.test.ts
```

**Expect:** the test passes.

**Fix if stuck:** If the test fails, the code does not do what the test expects. Read the failing line, then undo your last change.

To see the test do its job, break the rule in PART 1 on purpose. The test must fail. Then undo it.

**Stuck points.**

**Correct run:** Stop the run at the gate. A person says yes or no, and the demo prints the outcome.

**Common wrong turn:** Treating a missing answer as yes. With no answer the gate says no, so the reply is blocked.

| What you see | What it means | Fix |
| --- | --- | --- |
| The demo prints outcome: SENT_UNCHECKED on the NAIVE case | No gate ran, so the uncited reply was sent | Add a gate before every send that may be wrong |
| The gate prints a box with Reason and Draft | The person sees what the model wrote | Read the reason first, then approve or reject |
| A reply is sent with --approve y and no one read it | The answer was typed in advance, not read | Use a real person's answer for the gate |

## 4. Code Pointer

Open `labs/03-gates.ts`. Read the code from the top. The file has only the code for the lesson.

The promise test is `tests/promises/03.test.ts`.

The code that draws the screen is in `show/`. You can skip it.

## 5. Self-Check

**Question:** What should happen if nobody answers? Which way should the default go?

**Answer:** Stop the run at the gate. A person says yes or no, and the demo prints the outcome.

**Next:** [Workflow, one agent, multi-agent](04-shapes.md)
