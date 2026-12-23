---
type: tool-dossier
tool: mytake
revision: 5
gate: 02-contract
decision: pending
---
# AIQ-Lite by Luisfe · MyTake review desk

**23 December 2026 UTC · Revision 5.** [00 · Scope](01_init/01_pipeline/00-scope.md) was approved at `298bfcf6`. [01 · Trace](01_init/01_pipeline/01-trace.md) revision 1 was approved at `866d6c20`. Card 02 contract review is the active gate and remains pending. Review [02 · Contract](01_init/01_pipeline/02-contract.md). No contract acceptance or implementation is authorized.

1. Compare approved 00 and 01 against the [blueprint](01_init/takemix-blueprint.md), [spec](01_init/takemix-tool-spec.md) and staged contract.
2. Carry forward the approved choices. Present one open question at a time with options and a recommendation. Wait for the reviewer’s decision.
3. Keep 02 pending review. No implementation, 03 planning or live work is authorized.

| Stage | Read now | Evidence needed to leave |
|---|---|---|
| [01 Init](01_init/CONTEXT.md) | [Blueprint](01_init/takemix-blueprint.md) · [Tool spec](01_init/takemix-tool-spec.md) · [Walkthrough](01_init/walkthrough.md) | 00 and 01 approved. Card 02 is pending review |
| [02 Contract](02_contract/CONTEXT.md) | [Full contract](02_contract/takemix-contract.md) · [Five editable review stages](02_contract/01_review/CONTEXT.md) · [Verification matrix](02_contract/acceptance.md) | Decision on each included effect and the first Sol assignment |
| [03 Resolve](03_resolve/CONTEXT.md) | [Sol handoff](03_resolve/sol-handoff.md) | Reviewed `mytake-plan.md`, still unwritten |
| [04 Execute](04_execute/CONTEXT.md) | [Script and output map](02_contract/work-orders.md) | One accepted candidate, slice by slice |
| [05 Test](05_test/CONTEXT.md) | [Independent checks](01_init/01_pipeline/05-test.md) | Reproducible offline results |
| [06 Run](06_run/CONTEXT.md) | [Rehearsal](01_init/01_pipeline/06-run.md) | Separate authorization and observed results per target |
| [07 Debug](07_debug/CONTEXT.md) | [Return](01_init/01_pipeline/07-return.md) | Regression evidence, decision memo and return to Master |

The existing `takemix` directory and document filenames keep earlier review links stable. Use **MyTake** in the app and `mytake` for new outputs. Master owns any promoted runtime. The only proposed candidate sits at `04_execute/mytake/`. No runtime exists. For the next assignment read [one card](01_init/01_pipeline/README.md), obtain the human's exact decision and record its revision. Link sanitized evidence here. A changed upstream input reopens dependent decisions.

For each future approved stage, substage or selected direction, leave one concise Markdown note in [Card 02 decision notes](02_contract/02_decisions/CONTEXT.md) for code review. Revisit it when inputs change.

[Builder](../../../AGENTS.md) · [All outputs](../../CONTEXT.md) · [Review template](../../../../../_templates/review.md)
