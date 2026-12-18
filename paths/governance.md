# Path: Governance

**For:** Builders and leaders who ship agents.

**Goal:** Pass a security review.

**Time:** The workshop day, or about 4 hours on your own.

## How to work

- Run each lab with --naive first. Watch what goes wrong.
- Then run it with --demo. Watch the fix.
- Fill in one section of the [governance template](https://claude.ai/artifact/CkB8qnRJqb7Yn1VdGtnqzj#agent-governance) after each part.
- Copy the matching [prompt card](https://claude.ai/artifact/CkB8qnRJqb7Yn1VdGtnqzj#prompt-cards) into any AI chat.
- You do not code? Skip the commands. Use the template and the cards.
- The labs use their own story. The idea is the same as in the workshop.

## Setup

```bash
bun install
bun test
```

## Agent identity

Template section: Agent Identity. Card 1.

| Lab | Commands | What to notice |
| --- | --- | --- |
| Identity and scopes | `bun run lab identity-and-scopes --naive` then `bun run lab identity-and-scopes --demo` | One shared key lets any bot do anything. Each bot needs its own token. |

Read more in the [Keycloak docs](https://www.keycloak.org/documentation).

## Tool permissions

Template section: Tool Permissions. Card 2.

| Lab | Commands | What to notice |
| --- | --- | --- |
| Acting for a user | `bun run lab act-for-user --naive` then `bun run lab act-for-user --demo` | The bot never does more than its user allows. |

Read more in the [OpenFGA guide for agents](https://openfga.dev/docs/modeling/agents).

## Prompt injection guardrails

Template section: Prompt Injection Guardrails. Card 3.

| Lab | Commands | What to notice |
| --- | --- | --- |
| Instructions versus data | `bun run lab instructions-vs-data --naive` then `bun run lab instructions-vs-data --demo` | An email can carry a hidden order. |
| Guardrails and PHI redaction | `bun run lab guardrails --naive` then `bun run lab guardrails --demo` | A real citation can still sit next to a wrong dose. |
| The claim checker | `bun run lab fact-checker --naive` then `bun run lab fact-checker --demo` | Code checks every sentence against its source. |

## Durable execution and recovery

Template section: Durable Execution and Recovery. Card 4. Open the team tab of the template.

| Lab | Commands | What to notice |
| --- | --- | --- |
| Crash and resume | `bun run lab crash-and-resume --naive` then `bun run lab crash-and-resume --demo` | After a crash, each lead still gets one email. |
| Memory the bots share | `bun run lab shared-memory --naive` then `bun run lab shared-memory --demo` | A planted note is refused. |

## Traces and cost per outcome

Template section: Traces and Cost per Outcome. Card 5.

| Lab | Commands | What to notice |
| --- | --- | --- |
| Budgets | `bun run lab budgets --naive` then `bun run lab budgets --demo` | A call never starts if it can pass the cap. |
| Model routing and caching | `bun run lab model-routing --naive` then `bun run lab model-routing --demo` | Small first can cost far less. A failed check sends nothing. |

To see real traces, use the [Langfuse workshop](https://github.com/learnwithparam/langfuse-observability-workshop). It needs Docker and a model key.

## Automated eval release gates

Template section: Automated Eval Release Gates. Card 6.

| Lab | Commands | What to notice |
| --- | --- | --- |
| Evals and the release gate | `bun run lab evals-and-release --naive` then `bun run lab evals-and-release --demo` | No tests means no release. |

For a release gate on a real app, use the [evals workshop](https://github.com/learnwithparam/ai-evals-workshop). It needs Docker and a model key.

## Your production release checklist

Template section: Your Production Release Checklist. Cards 6 and 7.

| Lab | Commands | What to notice |
| --- | --- | --- |
| Put it all together | `bun run lab end-to-end --naive` then `bun run lab end-to-end --demo` | One note goes through every guard. The record shows each step. |

## When you finish

You can show a filled template and a release checklist to your security team.

Where does it run? See the [deploy workshop](https://github.com/learnwithparam/deploy-agentic-ai-workshop).

Next: [Advanced](advanced.md).
