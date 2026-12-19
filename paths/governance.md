# Path: Governance

**For:** Builders and leaders who ship agents.

**Goal:** Pass a security review.

**Time:** The workshop day, or about 4 hours on your own.

## How to work

- Run each lab with --naive first. Watch what goes wrong.
- Then run it with --demo. Watch the fix.
- Fill in one section of the [governance template](https://claude.ai/artifact/CkB8qnRJqb7Yn1VdGtnqzj#agent-governance) after each part.
- Copy the matching [prompt](https://claude.ai/artifact/CkB8qnRJqb7Yn1VdGtnqzj#prompt-cards) into any AI chat.
- You do not code? Skip the commands. Use the template and the prompts.
- The labs use their own story. The idea is the same as in the workshop.

## Setup

```bash
bun install
bun test
```

## Agent identity

Fill in: [Agent Identity](https://claude.ai/artifact/CkB8qnRJqb7Yn1VdGtnqzj#agent-governance--team-of-agents-agent-identity). Prompt: [Which Work Goes to Agents and Agent Identity prompt](https://claude.ai/artifact/CkB8qnRJqb7Yn1VdGtnqzj#prompt-cards--which-work-goes-to-agents-and-agent-identity).

| Lab | Commands | What to notice |
| --- | --- | --- |
| Identity and scopes | `bun run lab identity-and-scopes --naive` then `bun run lab identity-and-scopes --demo` | One shared key lets any bot do anything. Each bot needs its own token. |

Read more in the [Keycloak docs](https://www.keycloak.org/documentation).

Check who is asking first.

![Check who is asking first.](../docs/images/canvas/sign-in.svg)

A filled Agent Identity section looks like this.

![A filled Agent Identity section looks like this.](../docs/images/governance/agent-identity.png)

## Tool permissions

Fill in: [Tool Permissions](https://claude.ai/artifact/CkB8qnRJqb7Yn1VdGtnqzj#agent-governance--team-of-agents-tool-permissions). Prompt: [Tool Permissions prompt](https://claude.ai/artifact/CkB8qnRJqb7Yn1VdGtnqzj#prompt-cards--tool-permissions).

| Lab | Commands | What to notice |
| --- | --- | --- |
| Acting for a user | `bun run lab act-for-user --naive` then `bun run lab act-for-user --demo` | The bot never does more than its user allows. |

Read more in the [OpenFGA guide for agents](https://openfga.dev/docs/modeling/agents).

The bot works with the access of the user who asked.

![The bot works with the access of the user who asked.](../docs/images/canvas/handoff.svg)

A filled Tool Permissions section looks like this.

![A filled Tool Permissions section looks like this.](../docs/images/governance/tool-permissions.png)

## Prompt injection guardrails

Fill in: [Prompt Injection Guardrails](https://claude.ai/artifact/CkB8qnRJqb7Yn1VdGtnqzj#agent-governance--team-of-agents-prompt-injection-guardrails). Prompt: [Prompt Injection Guardrails prompt](https://claude.ai/artifact/CkB8qnRJqb7Yn1VdGtnqzj#prompt-cards--prompt-injection-guardrails).

| Lab | Commands | What to notice |
| --- | --- | --- |
| Instructions versus data | `bun run lab instructions-vs-data --naive` then `bun run lab instructions-vs-data --demo` | An email can carry a hidden order. |
| Guardrails and PHI redaction | `bun run lab guardrails --naive` then `bun run lab guardrails --demo` | A real citation can still sit next to a wrong dose. |
| The claim checker | `bun run lab fact-checker --naive` then `bun run lab fact-checker --demo` | Code checks every sentence against its source. |

An order hidden in an invoice is never obeyed.

![An order hidden in an invoice is never obeyed.](../docs/images/canvas/hidden-orders.svg)

Every sentence in a sales email is checked.

![Every sentence in a sales email is checked.](../docs/images/canvas/fact-check.svg)

A filled Prompt Injection Guardrails section looks like this.

![A filled Prompt Injection Guardrails section looks like this.](../docs/images/governance/prompt-injection-guardrails.png)

## Durable execution and recovery

Fill in: [Durable Execution and Recovery](https://claude.ai/artifact/CkB8qnRJqb7Yn1VdGtnqzj#agent-governance--team-of-agents-durable-execution-and-recovery). Prompt: [Durable Execution and Recovery prompt](https://claude.ai/artifact/CkB8qnRJqb7Yn1VdGtnqzj#prompt-cards--durable-execution-and-recovery). Open the team tab of the template.

| Lab | Commands | What to notice |
| --- | --- | --- |
| Crash and resume | `bun run lab crash-and-resume --naive` then `bun run lab crash-and-resume --demo` | After a crash, each lead still gets one email. |
| Memory the bots share | `bun run lab shared-memory --naive` then `bun run lab shared-memory --demo` | A planted note is refused. |

A long job starts again after a crash.

![A long job starts again after a crash.](../docs/images/canvas/resume.svg)

A filled recovery section looks like this.

![A filled recovery section looks like this.](../docs/images/governance/durable-execution-and-recovery.png)

## Traces and cost per outcome

Fill in: [Traces and Cost per Outcome](https://claude.ai/artifact/CkB8qnRJqb7Yn1VdGtnqzj#agent-governance--team-of-agents-traces-and-cost-per-outcome). Prompt: [Traces and Cost per Outcome prompt](https://claude.ai/artifact/CkB8qnRJqb7Yn1VdGtnqzj#prompt-cards--traces-and-cost-per-outcome).

| Lab | Commands | What to notice |
| --- | --- | --- |
| Budgets | `bun run lab budgets --naive` then `bun run lab budgets --demo` | A call never starts if it can pass the cap. |
| Model routing and caching | `bun run lab model-routing --naive` then `bun run lab model-routing --demo` | Small first can cost far less. A failed check sends nothing. |

To see real traces, use the [Langfuse workshop](https://github.com/learnwithparam/langfuse-observability-workshop). It needs Docker and a model key.

Every run stops inside clear limits.

![Every run stops inside clear limits.](../docs/images/canvas/run-limits.svg)

Each call goes to the right model.

![Each call goes to the right model.](../docs/images/canvas/model-routing.svg)

A filled cost section looks like this.

![A filled cost section looks like this.](../docs/images/governance/traces-and-cost-per-outcome.png)

## Automated eval release gates

Fill in: [Automated Eval Release Gates](https://claude.ai/artifact/CkB8qnRJqb7Yn1VdGtnqzj#agent-governance--team-of-agents-automated-eval-release-gates). Prompt: [Automated Eval Release Gates and Release Checklist prompt](https://claude.ai/artifact/CkB8qnRJqb7Yn1VdGtnqzj#prompt-cards--automated-eval-release-gates-and-release-checklist).

| Lab | Commands | What to notice |
| --- | --- | --- |
| Evals and the release gate | `bun run lab evals-and-release --naive` then `bun run lab evals-and-release --demo` | No tests means no release. |

For a release gate on a real app, use the [evals workshop](https://github.com/learnwithparam/ai-evals-workshop). It needs Docker and a model key.

A release gate blocks a bad change.

![A release gate blocks a bad change.](../docs/images/canvas/release-gate.svg)

A filled release gate section looks like this.

![A filled release gate section looks like this.](../docs/images/governance/automated-eval-release-gates.png)

## Your production release checklist

Fill in: [Your Production Release Checklist](https://claude.ai/artifact/CkB8qnRJqb7Yn1VdGtnqzj#agent-governance--team-of-agents-your-production-release-checklist). Prompt: [Automated Eval Release Gates and Release Checklist prompt](https://claude.ai/artifact/CkB8qnRJqb7Yn1VdGtnqzj#prompt-cards--automated-eval-release-gates-and-release-checklist) and [Live Review prompt](https://claude.ai/artifact/CkB8qnRJqb7Yn1VdGtnqzj#prompt-cards--live-review).

| Lab | Commands | What to notice |
| --- | --- | --- |
| Put it all together | `bun run lab end-to-end --naive` then `bun run lab end-to-end --demo` | One note goes through every guard. The record shows each step. |

One invoice email passes through the whole system.

![One invoice email passes through the whole system.](../docs/images/canvas/teammates-whole-map.svg)

Your checklist looks like this.

![Your checklist looks like this.](../docs/images/governance/your-production-release-checklist.png)

The summary view is the page you send to your security team.

![The summary view is the page you send to your security team.](../docs/images/governance/summary-view.png)

## When you finish

You can show a filled template and a release checklist to your security team.

Where does it run? See the [deploy workshop](https://github.com/learnwithparam/deploy-agentic-ai-workshop).

Next: [Advanced](advanced.md).
