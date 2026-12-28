---
type: tool-dossier
tool: mytake
revision: 7
gate: 01-init
decision: pending
---
# AIQ-Lite by Luisfe · MyTake review desk

**Current step · 01-init, review of scope v7.** On 28 December 2026 Luisfe asked for revision. The v6 contract is held and [scope v7](01_init/mytake-scope-v7.md) comes first. Its decision is pending. Status is in the [checkpoint](01_init/STATE_01.md).

**23 December 2026 · Architecture proposal.** Luisfe approved [v6 00.1 · Public self-service](02_contract/02_decisions/v6-00-1.md). A person should be able to adapt the entire campaign for their own business with public materials and their own tools. The optional waitlist introduces the AIQ suite, still before alpha.

[00 · Scope v5](01_init/01_pipeline/00-scope.md) was approved at `298bfcf6`. [01 · Trace r1](01_init/01_pipeline/01-trace.md) was approved at `866d6c20`. Their approvals cover those revisions only. [02.1–02.5](02_contract/02_decisions/CONTEXT.md) are selected directions. [Card 02](01_init/01_pipeline/02-contract.md) is held.

1. Read [scope v7](01_init/mytake-scope-v7.md), then ask for one decision: approve, revise or hold.
2. Trace a changed row to the affected files and decisions.
3. Keep the v5 and v6 documents as references. No agent assignment, implementation or live action follows from this proposal. Approval only allows rewriting the specification, walkthrough and contract.

| Stage | Read now | Evidence needed to leave |
|---|---|---|
| [01 Init](01_init/CONTEXT.md) | [Scope v7](01_init/mytake-scope-v7.md) · [Checkpoint](01_init/STATE_01.md) · Held: [Blueprint v6](01_init/mytake-blueprint-v6.md), [Spec v6](01_init/mytake-tool-spec-v6.md), [Walkthrough r2](01_init/mytake-walkthrough-r2.md) | One human decision on scope v7 |
| [02 Contract](02_contract/CONTEXT.md) | Held: [Scope check](02_contract/mytake-scope-check.md) · [Contract v6](02_contract/mytake-contract-v6.md) · [Matrix](02_contract/mytake-acceptance-v6.md) | [Revise](02_contract/02_decisions/v6-02-contract.md). Held until scope v7 is decided |
| [03 Resolve](03_resolve/CONTEXT.md) | [Retired v5 handoff](03_resolve/sol-handoff.md) | Separately assigned and reviewed `mytake-plan.md`, still unwritten |
| [04 Execute](04_execute/CONTEXT.md) | [Script and output map](02_contract/mytake-work-orders-v6.md) | One accepted candidate, slice by slice |
| [05 Test](05_test/CONTEXT.md) | [Independent checks](01_init/01_pipeline/05-test.md) | Reproducible offline results |
| [06 Run](06_run/CONTEXT.md) | [Rehearsal](01_init/01_pipeline/06-run.md) | Separate authorization and observed results per target |
| [07 Debug](07_debug/CONTEXT.md) | [Return](01_init/01_pipeline/07-return.md) | Regression evidence, decision memo and return to Master |

The existing `takemix` directory and document filenames keep earlier review links stable. Use **MyTake** in the app and `mytake` for new outputs. Master owns any promoted runtime. The only proposed candidate sits at `04_execute/mytake/`. No runtime exists. For the next assignment read [one card](01_init/01_pipeline/README.md), obtain the human's exact decision and record its revision. Link sanitized evidence here. A changed upstream input reopens dependent decisions.

For each future approved stage, substage or selected direction, leave one concise Markdown note in [Card 02 decision notes](02_contract/02_decisions/CONTEXT.md) for code review. Revisit it when inputs change.

[Builder](../../../AGENTS.md) · [All outputs](../../CONTEXT.md) · [Review template](../../../../../_templates/review.md)
