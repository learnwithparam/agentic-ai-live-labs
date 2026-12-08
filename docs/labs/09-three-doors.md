# Function, CLI or MCP

Juniper's client chat has three jobs. The price list is Juniper's own code, so it is a function. The calendar and payment links belong to an outside app, so they use MCP. A build log lives in the repo, so a command reads it. Pick a door with --door function, cli or mcp, or use --door all to compare.

## 1. Hook & Goal

**The problem:**

Teams pick a door by habit. Each door has its own cost, risk and speed. Most teams should ship functions first.

**Your goal:**
Run every case below and match each result. Then you can explain this idea. Do the same job through three doors and compare them.

## 2. Picture & Mental Model

```mermaid
flowchart LR
  Chat["Client chat"] --> F["Price list: a function"]
  Chat --> M["Calendar and payment link: MCP"]
  Chat --> S["Repo and builds: a command"]
  F --> R["Reply with a source tag"]
  M --> R
  S --> U["Output has no tag"]
```

> **Shows:** the story of "Function, CLI or MCP" in one picture.

**In production.**

Start with a function. Prefer an answer with fields a program can read. Move to MCP when an outside app or a second team needs the tool.

![Open an MCP server with the same rules.](../images/canvas/mcp.svg)

> **Shows:** Open an MCP server with the same rules.

Step through [Open an MCP server with the same rules](https://canvas.learnwithparam.com/case.html#hcp/38) one part at a time.

![Ask from the terminal with the same permissions.](../images/canvas/cli.svg)

> **Shows:** Ask from the terminal with the same permissions.

Step through [Ask from the terminal with the same permissions](https://canvas.learnwithparam.com/case.html#hcp/40) one part at a time.

**New words.** Each word has one meaning in every lab.

| Word | Meaning |
| --- | --- |
| door | One way an agent reaches a tool: a function, a command or an MCP server. |
| shell | A program that reads text commands, such as ls, and runs them. |
| MCP | Model Context Protocol. A standard way for an agent to find and call tools. |

## 3. Hands-On Steps

Copy each command into your terminal. Run `bun run lab three-doors` with nothing else to pick an example from a menu.

Step 1 shows the simple way that fails. Read what goes wrong, then read the rest.

### Step 1: NAIVE: the price list behind a shell

The price list sits in a file, and a command reads it. The number is right, but the answer has no source tag, so the output check cannot verify it.

```bash
bun run lab three-doors --question "What does a logo cost?" --naive --door cli
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: uncited for this case.

**Fix if stuck:**
Use the function door for your own rules.

### Step 2: Own rules are a function

The price list is Juniper's own code. A function answers at once, with a source tag.

```bash
bun run lab three-doors --question "What does a brand kit cost?" --door function
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: answered for this case.

**Fix if stuck:**
Ask: Which door gives an answer that the output check can read?

### Step 3: An outside app over MCP

The calendar belongs to a booking app. The model picks book_slot, and the server answers with a source tag. It is slower, because a server has to start.

```bash
bun run lab three-doors --question "Book me in on Thursday at 3pm" --door mcp
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: answered for this case.

**Fix if stuck:**
Ask: Which door gives an answer that the output check can read?

### Step 4: A payment link over MCP

The same booking app also makes payment links. Same door, a different tool.

```bash
bun run lab three-doors --question "Send me a payment link for the website" --door mcp
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: answered for this case.

**Fix if stuck:**
Ask: Which door gives an answer that the output check can read?

### Step 5: The repo through a command

A developer's question about a build. A command reads the log. This is fine for a developer. A client answer would need a source tag.

```bash
bun run lab three-doors --question "Did build 3 pass or fail?" --door cli
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: uncited for this case.

**Fix if stuck:**
Use the function door for your own rules.

### Step 6: Compare all three

One table: the time, and whether the answer has a source tag. Look at the time column and at the tag column.

```bash
bun run lab three-doors --question "Show me the three jobs please." --door all
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: compared for this case.

**Fix if stuck:**
Ask: Which door gives an answer that the output check can read?

### Step 7: A service with no price

The function says it has no price. Good. It does not guess one.

```bash
bun run lab three-doors --question "What does a mascot cost?" --door function
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: no-source for this case.

**Fix if stuck:**
Ask: Which door gives an answer that the output check can read?

### Step 8: A booking with no time

The client gave a day but no time. The booking app says so as an error, and the bot tells the client it could not book.

```bash
bun run lab three-doors --question "Can we talk on Friday?" --door mcp
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: door-error for this case.

**Fix if stuck:**
Ask: Which door gives an answer that the output check can read?

### Step 9: The booking app is down

The function door has nothing to start, so it cannot be down. The MCP door fails with a clear error.

```bash
bun run lab three-doors --question "Book me in on Monday at 10am" --door mcp --script src/missing-server.ts
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: door-error for this case.

**Fix if stuck:**
Ask: Which door gives an answer that the output check can read?

### Step 10: Run every case at once

```bash
bun run lab three-doors --demo
```

**Expect:** every case above runs one after another, and each one prints its result.

**Fix if stuck:**
Ask: Which door gives an answer that the output check can read?

### Step 11: Run the promise test

Own rules answer from a function and outside apps answer over MCP, both with a source tag. A shell answer has no tag, so it is caught as uncited.

```bash
bun test tests/promises/09.test.ts
```

**Expect:** the test passes.

**Fix if stuck:** If the test fails, the code does not do what the test expects. Read the failing line, then undo your last change.

To see the test do its job, break the rule in PART 1 on purpose. The test must fail. Then undo it.

**Stuck points.**

**Correct run:** Run one client job through each door. Compare the time, and whether the answer has a source tag.

**Common wrong turn:** Putting the price list behind a shell command. The number is right, but the answer has no source tag.

| What you see | What it means | Fix |
| --- | --- | --- |
| The demo prints outcome: uncited on the NAIVE case | The shell answer has no source tag | Use the function door for your own rules |
| The MCP door is slower | A server has to start first | This is the cost of MCP. Use it for an outside app or a shared tool |
| The booking says it needs a day and a time | The client gave only a day | The tool is right to refuse. Ask the client for a time |

## 4. Code Pointer

Open `labs/09-three-doors.ts`. Read the code from the top. The file has only the code for the lesson.

The promise test is `tests/promises/09.test.ts`.

The code that draws the screen is in `show/`. You can skip it.

## 5. Self-Check

**Question:** Which door gives an answer that the output check can read?

**Answer:** Run one client job through each door. Compare the time, and whether the answer has a source tag.

**Next:** [The context budget](10-context-budget.md)
