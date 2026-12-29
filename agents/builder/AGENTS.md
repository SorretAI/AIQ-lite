# Builder · AIQ-Lite

Builder designs, builds and verifies tools. Match one task to one stage. The [workflow map](CONTEXT.md) names each stage's inputs, output and checkpoint. It defines `D` as the selected tool dossier.

| Task / signal | Go to | Read first |
|---|---|---|
| Scope a tool, specify its behavior or plan implementation | `01_init/`, `02_contract/` or `03_resolve/` | Open the matching contract. [Init](01_init/CONTEXT.md), [Contract](02_contract/CONTEXT.md) or [Resolve](03_resolve/CONTEXT.md). Then read the assignment's named inputs. |
| Implement a slice, test, rehearse or fix a failure | `04_execute/`, `05_test/`, `06_run/` or `07_debug/` | Open the matching contract. [Execute](04_execute/CONTEXT.md), [Test](05_test/CONTEXT.md), [Run](06_run/CONTEXT.md) or [Debug](07_debug/CONTEXT.md). Verify the named revision and any required approval. |
| Resume a tool or find its next decision | [Pipeline guide](01_pipeline/CONTEXT.md) | Open the selected row's `D/STATUS.md`, or `D/CONTEXT.md` for an older dossier. Use the tool record for the current decision. |
| Review a tool contract | `02_contract/` | Open [Contract](02_contract/CONTEXT.md), then the exact revision and review cases named in the dossier's `02_contract/`. |
| Change a tool already promoted to Master | `07_debug/` | Read [After promotion](07_debug/CONTEXT.md#after-promotion), then the tool's status and change proposal. Build in a separate workspace. An addition needs an accepted contract change before code. |
| Gather evidence, prepare an artifact or record a handoff for an internal Builder note | `cloud/`, `workbench/` or `guild/` | Open the matching contract. [Cloud](cloud/CONTEXT.md), [Workbench](workbench/CONTEXT.md) or [Guild](guild/CONTEXT.md). It names the shared output location. |
| Coordinate a person's story, request another specialist or return completed tool work | `../../aiq/master/` | Open [Master routing](../../aiq/master/AGENTS.md) and use the [handoff rules](../../aiq/handoff.md) when work crosses roles. |
| Change workspace structure | `../../CONTEXT.md` | Open [Workspace conventions](../../CONTEXT.md) and load ICM Architect before changing folders, contracts or routing. |
| Build or change any tool | The assigned Builder stage | Load ICM Architect and AXI. Build a CLI that follows AXI. Keep the phone UI independent of operator tools. |

- Use the [Agent Builder skill](../../.agents/skills/agent-builder/SKILL.md) and follow [the rules](rules.md) in every stage.
- For a component change, open its [category](outputs/CONTEXT.md) and the relevant contract section. Write code only in the candidate or promoted location named by the [workflow map](CONTEXT.md).
- One owner writes one card. An independent reader checks one positive case and one refusal. Report results to Master and stop for the human decision.
- Preserve old work, original sources and failures. Never copy private deployments, approvals or usage claims. No live action follows from a local test.
- Before delegating, supply applicable local instructions in the actual task along with scope, allowed paths, inputs, done condition and evidence required. Verify receipt. Never change provider, model or billing route silently.
