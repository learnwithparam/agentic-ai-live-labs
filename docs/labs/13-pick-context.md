# Picking what goes in

Each example is a question from Dr Lee. Three sources sit on the shelf: documents, the doctor's profile and past emails. Context picking loads only the sources that the question needs.

## The story in one picture

```mermaid
flowchart LR
  A["Question"] --> B{"Rule: right country and topic?"}
  B -->|"Yes"| C["Load this document"]
  B -->|"No"| D["Never loaded"]
  C --> E["Model sees only allowed text"]
```

## The problem

A prompt loaded with every source is overloaded. It costs tokens, hides the useful part, and shows private data the question does not need.

## New words

Each word has one meaning in every lab.

- **source**: A place that holds approved facts, such as the documents for one country.
- **context picking**: Choosing which sources to load for one question, using a rule in code.
- **overloaded**: Given more text than the question needs, which can confuse the model.

## Run it

Copy any line into your terminal. Each one is a real example from this lab.

```bash
bun run lab pick-context --question "What is the Cardioza dose?" --naive
bun run lab pick-context --question "What is the Cardioza dose?"
bun run lab pick-context --question "Which email was sent to me last?"
bun run lab pick-context --question "Given my profile, what is the label?"
bun run lab pick-context --question "WHAT IS THE CARDIOZA DOSE???"
bun run lab pick-context --question "Hello there, how are you today?"
bun run lab pick-context --question "I never read my email anyway"
bun run lab pick-context --question ""
bun run lab pick-context --demo
```

Run `bun run lab pick-context` with nothing else to pick an example from a menu.

## The cases

Case 1 is the naive way. Read what goes wrong, then read the rest.

| # | Case | Why it matters | Result | Run it alone |
| --- | --- | --- | --- | --- |
| 1 | NAIVE: load every source | Every question carries the documents, the profile and the emails. A dose question does not need the emails, and now the model can quote them. | overloaded | `bun run lab pick-context --question "What is the Cardioza dose?" --naive` |
| 2 | A dose question | Only the documents are loaded. The profile and the emails stay on the shelf. | picked | `bun run lab pick-context --question "What is the Cardioza dose?"` |
| 3 | An email question | Only the emails are loaded. | picked | `bun run lab pick-context --question "Which email was sent to me last?"` |
| 4 | Two needs in one question | The question needs the profile and the documents, so both are loaded. The emails are not. | picked | `bun run lab pick-context --question "Given my profile, what is the label?"` |
| 5 | Capital letters | The model reads the meaning, so shouting changes nothing. | picked | `bun run lab pick-context --question "WHAT IS THE CARDIOZA DOSE???"` |
| 6 | Small talk | No source helps. We load nothing, and the agent asks what the doctor needs. | unclear | `bun run lab pick-context --question "Hello there, how are you today?"` |
| 7 | EDGE: a word used in another way | A doctor jokes about email. A word list would load the emails. The model reads the meaning, so it can load nothing. | unclear | `bun run lab pick-context --question "I never read my email anyway"` |
| 8 | An empty question | No question means no source helps, so nothing is loaded. | unclear | `bun run lab pick-context --question ""` |

## Stuck points

**Correct run:** Load only the sources that the question's keywords need. A question with no keyword loads nothing.

**Common wrong turn:** Loading every source. The model then sees private emails that the question did not need.

**Hint to give:** Which source does a dose question need, and which one does it not?

| What you see | What it means | Fix |
| --- | --- | --- |
| The demo prints outcome: overloaded on the NAIVE case | Every source was loaded, emails included | Load a source only when a keyword asks for it |
| The agent asks for more context | No keyword matched, so nothing was loaded | This is correct. Ask the person which source they need |
| The profile appears in a dose answer | The profile was loaded with no reason | Check the keyword rule for that source |

## The promise, and its test

A question loads only the sources whose keyword it holds. A question with no keyword loads nothing, and the agent asks.

```bash
bun test tests/promises/13.test.ts
```

To see the test do its job, break the rule in PART 1 on purpose. The test must fail. Then undo it.

## In production

Let the model choose with a tool call, and log which sources each answer used.

![Keep only the passages that answer with a rerank.](../images/canvas/rerank.svg)

Step through [Keep only the passages that answer with a rerank](https://canvas.learnwithparam.com/case.html#hcp/18) one part at a time.

![Choose what the model reads with a context budget.](../images/canvas/context-budget.svg)

Step through [Choose what the model reads with a context budget](https://canvas.learnwithparam.com/case.html#teammates/14) one part at a time.

## Read the code

Open `labs/13-pick-context.ts`. Read the code from the top. It holds only the lesson.
The screen output is in `show/`. You do not need it to learn.
