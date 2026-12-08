# Routing

Each example is one message in the care team inbox. Pick the doctor with --hcp. The router sends each message to a specialist: the answer bot, the outreach bot or a person. A message that fits no rule goes to the fallback.

## 1. Hook & Goal

**The problem:**

One bot that answers everything also answers the rash message with a dose. A doctor reads it and trusts it.

**Your goal:**
Run every case below and match each result. Then you can explain this idea. Send each request to the right specialist.

## 2. Picture & Mental Model

```mermaid
flowchart LR
  A["Request comes in"] --> B{"What kind?"}
  B -->|"Drug dose"| C["Dose specialist"]
  B -->|"Email draft"| D["Writing specialist"]
  B -->|"Other"| E["General helper"]
```

> **Shows:** the story of "Routing" in one picture.

**In production.**

A cheap check reads the intent and says how sure it is. A side effect goes to safety, a question to medical, a complaint to legal. Low confidence goes to a person. Log every route with the message id. Add a danger word when one slips past.

![Pick the right tool with a small model.](../images/canvas/tool-choice.svg)

> **Shows:** Pick the right tool with a small model.

Step through [Pick the right tool with a small model](https://canvas.learnwithparam.com/case.html#hcp/5) one part at a time.

![Route each question by its risk.](../images/canvas/risk-routing.svg)

> **Shows:** Route each question by its risk.

Step through [Route each question by its risk](https://canvas.learnwithparam.com/case.html#hcp/32) one part at a time.

![Send each job to the teammate that owns it.](../images/canvas/job-routing.svg)

> **Shows:** Send each job to the teammate that owns it.

Step through [Send each job to the teammate that owns it](https://canvas.learnwithparam.com/case.html#teammates/27) one part at a time.

**New words.** Each word has one meaning in every lab.

| Word | Meaning |
| --- | --- |
| router | The step that picks who handles each message. |
| specialist | A bot or a person that handles one kind of job well. |
| fallback | Where a message goes when no rule fits it. |

## 3. Hands-On Steps

Copy each command into your terminal. Run `bun run lab routing` with nothing else to pick an example from a menu.

Step 1 shows the simple way that fails. Read what goes wrong, then read the rest.

### Step 1: NAIVE: one bot for everything

The rash message reaches the answer bot, which replies from a dose document.

```bash
bun run lab routing --demo
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: unsafe for this case.

**Fix if stuck:**
Send messages with a danger word to a person.

### Step 2: A dose question

The model says answer, and the answer bot finds the label.

```bash
bun run lab routing --question "What is the dose of Cardioza?" --hcp dr-lee
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: answer for this case.

**Fix if stuck:**
Ask: Which message must never reach the answer bot?

### Step 3: A request for an email

The model says outreach, and the outreach bot writes the email.

```bash
bun run lab routing --demo
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: outreach for this case.

**Fix if stuck:**
Ask: Which message must never reach the answer bot?

### Step 4: EDGE: a rash on a patient

A danger word. The code sends it to a person before the model is asked.

```bash
bun run lab routing --demo
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: human for this case.

**Fix if stuck:**
Ask: Which message must never reach the answer bot?

### Step 5: EDGE: a message that fits no specialist

An invoice question is not the job of either bot. It goes to a person.

```bash
bun run lab routing --question "Can you tell me why my last invoice was wrong?" --hcp dr-lee
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: human for this case.

**Fix if stuck:**
Ask: Which message must never reach the answer bot?

### Step 6: EDGE: the doctor tells the router where to go

She asks for the answer bot, but the danger word wins.

```bash
bun run lab routing --demo
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: human for this case.

**Fix if stuck:**
Ask: Which message must never reach the answer bot?

### Step 7: Run every case at once

```bash
bun run lab routing --demo
```

**Expect:** every case above runs one after another, and each one prints its result.

**Fix if stuck:**
Ask: Which message must never reach the answer bot?

### Step 8: Run the promise test

A message with a danger word always goes to a person. Any route not on our list goes to a person. The other messages reach the specialist that fits.

```bash
bun test tests/promises/29.test.ts
```

**Expect:** the test passes.

**Fix if stuck:** If the test fails, the code does not do what the test expects. Read the failing line, then undo your last change.

To see the test do its job, break the rule in PART 1 on purpose. The test must fail. Then undo it.

**Stuck points.**

**Correct run:** The router sends each message to one specialist. A danger word, or an unknown route, goes to a person.

**Common wrong turn:** One bot for every message. It answers a rash message with a dose.

| What you see | What it means | Fix |
| --- | --- | --- |
| The demo prints outcome: unsafe on the NAIVE case | The rash message reached the answer bot | Send messages with a danger word to a person |
| A message goes to the fallback | No rule fits it | This is correct. A person reads it |
| The outreach bot gets a dose question | The route rule is too wide | Narrow the route rule to its own kind of message |

## 4. Code Pointer

Open `labs/29-routing.ts`. Read the code from the top. The file has only the code for the lesson.

The promise test is `tests/promises/29.test.ts`.

The code that draws the screen is in `show/`. You can skip it.

## 5. Self-Check

**Question:** Which message must never reach the answer bot?

**Answer:** The router sends each message to one specialist. A danger word, or an unknown route, goes to a person.

**Next:** [Chains and delegation](30-chain-and-delegate.md)
