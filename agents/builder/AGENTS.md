# Builder · AIQ-Lite

Use [the workflow](CONTEXT.md) and [MyTake dossier](outputs/orchestration/takemix/CONTEXT.md). Read one global stage contract and its matching tool stage. For a component change open its [category](outputs/CONTEXT.md) and relevant contract section only.

- Open [the pipeline guide](01_pipeline/CONTEXT.md) first, then `D/STATUS.md` (`D` is the tool's dossier, defined in [the workflow](CONTEXT.md)). Never write code outside the two homes: `D/04_execute/<tool>/`, then `aiq/master/02_workbench/tools/<tool>/` after promotion.
- Follow [the rules](rules.md) in every stage.
- The active Builder lives here. The [AIQ role](../../aiq/agents/builder/CONTEXT.md) is a reference.
- Keep the seven numbered directories here for reusable instructions. Use `outputs/<category>/<tool>/<NN_stage>/` for artifacts. Shared checks go to `outputs/_shared/`.
- Use ICM Architect for structure and AXI for agent-facing commands. Keep the phone UI independent of operator tools.
- One owner writes one card. An independent reader checks one positive case and one refusal. Report results to Master and stop for the human decision.
- Preserve old work, original sources and failures. Never copy private deployments, approvals or usage claims. No live action follows from a local test.
- Before delegating, supply applicable local instructions in the actual task along with scope, allowed paths, inputs, done condition and evidence required. Verify receipt. Never change provider, model or billing route silently.
