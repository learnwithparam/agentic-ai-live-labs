# MCP basics

Maya's inbox manager has three MCP servers: Gmail, Slack and Drive. Each runs as a separate program and speaks JSON-RPC. Each has a search tool and a get_user tool. The agent lists the tools, picks the best two, and lets the model choose between them.

## 1. Hook & Goal

**The problem:**

Three servers give six tools, and two pairs share a name. Sending every tool on every call costs tokens and sends a call to the wrong server.

**Your goal:**
Run every case below and match each result. Then you can explain this idea. Discover and call tools from a real MCP server instead of hard-coding them.

## 2. Picture & Mental Model

```mermaid
flowchart LR
  A["Question"] --> B{"Small talk?"}
  B -->|"Yes"| X["Reply, no tools"]
  B -->|"No"| C["Search the tool descriptions"]
  C --> D["Model sees the top 2 tools"]
  D --> E["Call the server that owns the tool"]
```

> **Shows:** the story of "MCP basics" in one picture.

**In production.**

Use the official MCP SDK and keep each server running. Search the tool descriptions, and show the model only the top few.

![Open an MCP server with the same rules.](../images/canvas/mcp.svg)

> **Shows:** Open an MCP server with the same rules.

Step through [Open an MCP server with the same rules](https://canvas.learnwithparam.com/case.html#hcp/38) one part at a time.

**New words.** Each word has one meaning in every lab.

| Word | Meaning |
| --- | --- |
| MCP | Model Context Protocol. A standard way for an agent to find and call tools. |
| MCP server | The program that owns the tools and runs them when asked. |
| JSON-RPC | The message format that MCP uses. Each request and reply is one JSON message. |

## 3. Hands-On Steps

Copy each command into your terminal. Run `bun run lab mcp-basics` with nothing else to pick an example from a menu.

Step 1 shows the simple way that fails. Read what goes wrong, then read the rest.

### Step 1: NAIVE: every tool on every call

Six tools go to the model, and two are called get_user. The call goes to the first server with that name. That is Gmail, not Slack.

```bash
bun run lab mcp-basics --question "Who is Dana on Slack?" --naive
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: wrong-server for this case.

**Fix if stuck:**
Put the server name in front of each tool name.

### Step 2: Two tools, the right server

The tool search keeps two tools, and the Slack one is first. The call goes to Slack.

```bash
bun run lab mcp-basics --question "Who is Dana on Slack?"
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: answered for this case.

**Fix if stuck:**
Ask: Which server owns the tool the model named?

### Step 3: Find an email

The words signed and email point at the Gmail tools. The model sees only two tools.

```bash
bun run lab mcp-basics --question "Find the signed contract email"
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: answered for this case.

**Fix if stuck:**
Ask: Which server owns the tool the model named?

### Step 4: Find a file

Drive holds the brand guide. The Drive search tool is one of the two the model sees.

```bash
bun run lab mcp-basics --question "Which file has the brand guide?"
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: answered for this case.

**Fix if stuck:**
Ask: Which server owns the tool the model named?

### Step 5: Who owns a file

A who question picks the get_user tool. It is the Drive one, so the answer is the owner.

```bash
bun run lab mcp-basics --question "Who owns the brand guide file?"
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: answered for this case.

**Fix if stuck:**
Ask: Which server owns the tool the model named?

### Step 6: Small talk

A cheap check sees a greeting. No tool text is sent to the model, so the call costs almost nothing.

```bash
bun run lab mcp-basics --question "Hello there, how are you?"
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: no-tools for this case.

**Fix if stuck:**
Ask: Which server owns the tool the model named?

### Step 7: Nothing found

The tool runs but finds nothing. The bot says so, and does not make something up.

```bash
bun run lab mcp-basics --question "Find the holiday thread in my mail"
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: no-match for this case.

**Fix if stuck:**
Ask: Which server owns the tool the model named?

### Step 8: A tool reports an error

No mail has that word. The server marks the result as an error, and the client passes it on as text.

```bash
bun run lab mcp-basics --question "Who sent the refund mail?"
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: tool-error for this case.

**Fix if stuck:**
Ask: Which server owns the tool the model named?

### Step 9: See the messages

This is all MCP is: lines of JSON in, lines of JSON out. Read the method names and the tool list.

```bash
bun run lab mcp-basics --question "Who is Dana on Slack?" --show wire
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: listed for this case.

**Fix if stuck:**
Ask: Which server owns the tool the model named?

### Step 10: A tool the server does not have

The agent asks Slack for delete_everything. The server answers with a protocol error. The call goes nowhere.

```bash
bun run lab mcp-basics --question "Delete all the Slack messages." --tool delete_everything
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: tool-error for this case.

**Fix if stuck:**
Ask: Which server owns the tool the model named?

### Step 11: The servers are not there

The path is wrong, so nothing answers. The client finds no tools and says so, instead of hanging.

```bash
bun run lab mcp-basics --question "Who is Dana on Slack?" --script src/missing-server.ts
```

**Expect:** the run ends with a box that shows the result. The demo prints outcome: no-server for this case.

**Fix if stuck:**
Ask: Which server owns the tool the model named?

### Step 12: Run every case at once

```bash
bun run lab mcp-basics --demo
```

**Expect:** every case above runs one after another, and each one prints its result.

**Fix if stuck:**
Ask: Which server owns the tool the model named?

### Step 13: Run the promise test

The model sees at most two tools. Each call goes to the server that owns the tool, and small talk sends no tools at all.

```bash
bun test tests/promises/07.test.ts
```

**Expect:** the test passes.

**Fix if stuck:** If the test fails, the code does not do what the test expects. Read the failing line, then undo your last change.

To see the test do its job, break the rule in PART 1 on purpose. The test must fail. Then undo it.

**Stuck points.**

**Correct run:** The agent lists the tools, ranks them, and shows the model only the best two. Each call goes to the owning server.

**Common wrong turn:** Sending every tool on every call. It costs tokens, and a name that two servers share goes to the wrong one.

| What you see | What it means | Fix |
| --- | --- | --- |
| The demo prints outcome: wrong-server on the NAIVE case | Two servers share the name get_user | Put the server name in front of each tool name |
| The result is marked as an error | The server reported a failure, such as no match | Read the error text, then fix the input |
| The server runs but no tools appear | The client never asked for the tool list | Ask for the list first, then call a tool |

## 4. Code Pointer

Open `labs/07-mcp-basics.ts`. Read the code from the top. The file has only the code for the lesson.

The promise test is `tests/promises/07.test.ts`.

The code that draws the screen is in `show/`. You can skip it.

## 5. Self-Check

**Question:** Which server owns the tool the model named?

**Answer:** The agent lists the tools, ranks them, and shows the model only the best two. Each call goes to the owning server.

**Next:** [Trusting an MCP server](08-mcp-trust.md)
