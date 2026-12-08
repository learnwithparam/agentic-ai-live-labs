# Wake the bot and show its work

Each example wakes a bot. Give the hours of each wakeup with --times, where hour 0 is Monday 9am. Give webhook ids with --events, and send the same id twice to see a repeat. Add --approval true for a draft that needs Maya, and --approve with the hour of her yes. Add --fail true to make the model fail.

## 1. Hook & Goal

**The problem:**

A bot that wakes by itself can run twice, and nobody sees it. A tick repeats, or a webhook arrives twice, and the work is done again. A bot that waits for Maya all day is stuck.

**Your goal:**
Run every case below and match each result. Then you can explain this idea. Wake agents on a schedule or an event, and show their work on a board.

## 2. Picture & Mental Model

```mermaid
flowchart LR
  A["9am timer or GitHub issue"] --> B{"Key already on the board?"}
  B -->|"No"| C["Bot does its job"]
  B -->|"Yes"| X["Skip it"]
  C --> D["Card: done, waiting or failed"]
  D --> E["Maya's yes wakes the run"]
```

> **Shows:** the story of "Wake the bot and show its work" in one picture.

**In production.**

Use your scheduler or a queue, and keep the keys in a database. Alert Maya when a card says failed, or waits too long.

![Save each event in an inbox before any work.](../images/canvas/durable-inbox.svg)

> **Shows:** Save each event in an inbox before any work.

Step through [Save each event in an inbox before any work](https://canvas.learnwithparam.com/case.html#teammates/3) one part at a time.

![Wake the teammate on a timer.](../images/canvas/timer.svg)

> **Shows:** Wake the teammate on a timer.

Step through [Wake the teammate on a timer](https://canvas.learnwithparam.com/case.html#teammates/4) one part at a time.

**New words.** Each word has one meaning in every lab.

| Word | Meaning |
| --- | --- |
| wakeup | A moment when a bot starts on its own, from a timer or an event. |
| slot | One fixed period of time, such as one day, that a job runs in once. |
| board | A list of cards, one for each run, that shows what each agent did. |
| idempotent | Safe to run twice, with the same result as running once. |

## 3. Hands-On Steps

Copy each command into your terminal. Run `bun run lab wakeups-and-board` with nothing else to pick an example from a menu.

Step 1 shows the simple way that fails. Read what goes wrong, then read the rest.

### Step 1: NAIVE: every wakeup runs

The bot wakes at 9am and again at 10am on Monday. It sweeps the same inbox twice.

```bash
bun run lab wakeups-and-board --question "Sweep the inbox every weekday at 9am." --times '0,1' --naive
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: duplicates for this case.

**Fix if stuck:**
Make each slot one key, and run a key only once.

### Step 2: One sweep for each day

Hours 0 and 1 are Monday, and hour 24 is Tuesday. The board has two cards.

```bash
bun run lab wakeups-and-board --question "Sweep the inbox every weekday at 9am." --times '0,1,24'
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: once for this case.

**Fix if stuck:**
Ask: Which key would show that this slot already ran?

### Step 3: A webhook arrives twice

GitHub delivers the same issue event two times. The second delivery is ignored.

```bash
bun run lab wakeups-and-board --question "Triage issue-103 when GitHub posts it." --events 'delivery-9001,delivery-9001'
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: once for this case.

**Fix if stuck:**
Ask: Which key would show that this slot already ran?

### Step 4: NAIVE: a worker waits for Maya

The worker waits inside the run for her yes. Its card says running all day.

```bash
bun run lab wakeups-and-board --question "Draft the reply to the Acme contract mail." --times 0 --approval --hold
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: blocked for this case.

**Fix if stuck:**
Ask: Which key would show that this slot already ran?

### Step 5: Maya says yes a day later

The draft waits as a card. Her yes on Tuesday wakes the run, and it sends the draft.

```bash
bun run lab wakeups-and-board --question "Draft the reply to the Acme contract mail." --times 0 --approval --approve 24
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: resumed for this case.

**Fix if stuck:**
Ask: Which key would show that this slot already ran?

### Step 6: EDGE: Maya clicks yes twice

The second click has its own key and is ignored, so the draft goes out once.

```bash
bun run lab wakeups-and-board --question "Draft the reply to the Acme contract mail." --times 0 --approval --approve '24,25'
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: resumed for this case.

**Fix if stuck:**
Ask: Which key would show that this slot already ran?

### Step 7: EDGE: the model fails

The model is down. The board shows a failed card, so Maya can see it.

```bash
bun run lab wakeups-and-board --question "Sweep the inbox every weekday at 9am." --times 0 --fail
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: failed for this case.

**Fix if stuck:**
Ask: Which key would show that this slot already ran?

### Step 8: Run every case at once

```bash
bun run lab wakeups-and-board --demo
```

**Expect:** every case above runs one after another, and each one prints its result.

**Fix if stuck:**
Ask: Which key would show that this slot already ran?

### Step 9: Run the promise test

A key runs once, so the job is idempotent. A draft waits as a card, not as a worker. Maya's yes wakes it from its log. A failed run is a card that says failed.

```bash
bun test tests/promises/35.test.ts
```

**Expect:** the test passes.

**Fix if stuck:** If the test fails, the code does not do what the test expects. Read the failing line, then undo your last change.

To see the test do its job, break the rule in PART 1 on purpose. The test must fail. Then undo it.

**Stuck points.**

**Correct run:** Run each job once per slot, using its key. Every run appears on the board as a card.

**Common wrong turn:** Letting every wakeup run. A wakeup at 9am and again at 10am does the sweep twice.

| What you see | What it means | Fix |
| --- | --- | --- |
| The demo prints outcome: duplicates on the NAIVE case | The job ran twice in one day | Make each slot one key, and run a key only once |
| A card says failed | The run failed | Read the card. Fix the cause, then wake the bot again |
| A webhook is skipped | Its id was seen before | This is correct. A repeat is safe to skip |
| A card says running all day | A worker waits inside the run for Maya | Save the draft as waiting, and stop |

## 4. Code Pointer

Open `labs/35-wakeups-and-board.ts`. Read the code from the top. The file has only the code for the lesson.

The promise test is `tests/promises/35.test.ts`.

The code that draws the screen is in `show/`. You can skip it.

## 5. Self-Check

**Question:** Which key would show that this slot already ran?

**Answer:** Run each job once per slot, using its key. Every run appears on the board as a card.

**Next:** [One profile per doctor](36-hcp-360.md)
