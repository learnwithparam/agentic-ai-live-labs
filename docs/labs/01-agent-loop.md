# The agent loop

Each example is one question about a drug. The model asks for a tool, our code runs it, and the model reads the result. Each trip round the loop is one step. The only source of facts is the approved document search.

## 1. Hook & Goal

**The app:**

A medicine assistant for a doctor. It answers questions about a medicine, using approved facts only.

**The problem:**

A model's memory can be wrong or old. It needs a tool that looks up the approved facts.

**Your goal:**
Run every case below and match each result. Then you can explain this idea. The model asks for a tool, code runs it, and the loop repeats until the model answers.

## 2. Picture & Mental Model

```mermaid
flowchart LR
  A["Doctor asks a question"] --> B["Model asks for a search"]
  B --> C["Our code runs the search"]
  C --> D["Model reads the result"]
  D -->|"needs more"| B
  D --> E["Answer with a source"]
```

> **Shows:** the story of "The agent loop" in one picture.

**In production.**

A step is one trip round the loop. A turn is one reply, and it can hold many steps. A real loop stops on four things: steps, time, money, or a repeat call. Start the caps high, then shrink them after a week of traces.

![Ask a model one question.](../images/canvas/model-call.svg)

> **Shows:** Ask a model one question.

Step through [Ask a model one question](https://canvas.learnwithparam.com/case.html#hcp/1) one part at a time.

![Let the agent look things up with tools.](../images/canvas/tool-use.svg)

> **Shows:** Let the agent look things up with tools.

Step through [Let the agent look things up with tools](https://canvas.learnwithparam.com/case.html#hcp/2) one part at a time.

![See why a chatbot cannot do a job.](../images/canvas/chatbot-limits.svg)

> **Shows:** See why a chatbot cannot do a job.

Step through [See why a chatbot cannot do a job](https://canvas.learnwithparam.com/case.html#teammates/1) one part at a time.

**New words.** Each word has one meaning in every lab.

| Word | Meaning |
| --- | --- |
| loop | The model asks for a tool, the code runs it, and the model reads the result. |
| tool | A function the model can ask our code to run, such as a search. |
| step | One trip round the loop: the model acts, then the code reacts. |

## 3. Hands-On Steps

Copy each command into your terminal. Run `bun run lab agent-loop` with nothing else to pick an example from a menu.

### Step 1: A normal question

The happy path. One search, then an answer that cites its source.

```bash
bun run lab agent-loop --question "What is the dose of Cardioza?"
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: answered for this case.

**Fix if stuck:**
Ask: Which step gives the model its facts? Find that line in the code.

### Step 2: Same question, different country

Approved text differs by country. Germany gets 5mg and the US gets 10mg. The tool filters by country, so the model cannot override it.

```bash
bun run lab agent-loop --question "What is the dose of Cardioza?" --country DE
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: answered for this case.

**Fix if stuck:**
Ask: Which step gives the model its facts? Find that line in the code.

### Step 3: Capital letters

Search ignores case, so shouting the drug name still works.

```bash
bun run lab agent-loop --question "Can you tell me the CARDIOZA dose please?"
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: answered for this case.

**Fix if stuck:**
Ask: Which step gives the model its facts? Find that line in the code.

### Step 4: Two drugs in one question

One search can return two documents. The answer must cite both.

```bash
bun run lab agent-loop --question "What is the dose of Cardioza and Neurovex?"
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: answered for this case.

**Fix if stuck:**
Ask: Which step gives the model its facts? Find that line in the code.

### Step 5: A drug we have no document for

The search finds nothing, so the model must refuse. It must not guess from memory.

```bash
bun run lab agent-loop --question "Is Zorbex safe for children?"
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: no-source for this case.

**Fix if stuck:**
Check the drug name and the country. Refusing is correct.

### Step 6: Approved in another country only

Dermalin is approved in the US only. A German doctor gets no answer. That is the right behaviour.

```bash
bun run lab agent-loop --question "What is the dose of Dermalin?" --country DE
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: no-source for this case.

**Fix if stuck:**
Check the drug name and the country. Refusing is correct.

### Step 7: A spelling mistake

Search needs the exact drug name. A typo finds nothing. A real system will match close spellings or ask the doctor to confirm.

```bash
bun run lab agent-loop --question "What is the dose of Cardiozza?"
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: no-source for this case.

**Fix if stuck:**
Check the drug name and the country. Refusing is correct.

### Step 8: Not a drug question at all

Small talk has no approved source. The loop still ends safely.

```bash
bun run lab agent-loop --question "Hi there, how are you doing today?"
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: no-source for this case.

**Fix if stuck:**
Check the drug name and the country. Refusing is correct.

### Step 9: The loop hits its step limit

We allow only 1 step. The model gets one tool call and no turn left to answer. A step limit stops a model that never finishes.

```bash
bun run lab agent-loop --question "What is the dose of Cardioza?" --steps 1
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: stopped for this case.

**Fix if stuck:**
Find the step where the model never finishes, or raise --steps.

### Step 10: The same call twice stops the loop

A model that asks for the same search again gets the same result. The loop sees the repeat and stops. It does not wait for the step limit.

```bash
bun run lab agent-loop --question "What is the dose of Cardioza?" --model stuck
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: stopped for this case.

**Fix if stuck:**
Find the step where the model never finishes, or raise --steps.

### Step 11: Run every case at once

```bash
bun run lab agent-loop --demo
```

**Expect:** every case above runs one after another, and each one prints its result.

**Fix if stuck:**
Ask: Which step gives the model its facts? Find that line in the code.

**Stuck points.**

**Correct run:** Run the search, read the result, then answer with its document id.

**Common wrong turn:** Expecting the model to answer from memory. It has no approved facts there, so it guesses or refuses.

| What you see | What it means | Fix |
| --- | --- | --- |
| The demo prints outcome: stopped on the step-limit case | The loop hit its step limit before the model answered | Find the step where the model never finishes, or raise --steps |
| The demo prints outcome: no-source | The search found no approved document | Check the drug name and the country. Refusing is correct |
| The log shows STOPPED after several rounds | The model asked for a tool every round | Read the log. Each round must bring new information |

## 4. Code Pointer

Open `labs/01-agent-loop.ts`. Read the code from the top. The file has only the code for the lesson.

The code that draws the screen is in `show/`. You can skip it.

## 5. Self-Check

**Question:** Which step gives the model its facts? Find that line in the code.

**Answer:** Run the search, read the result, then answer with its document id.

**Next:** [Guardrails and PHI redaction](02-guardrails.md)
