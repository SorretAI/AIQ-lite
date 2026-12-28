---
type: tool-dossier
tool: mytake
revision: 7
gate: 02-contract
decision: replaced
---
# AIQ-Lite by Luisfe · MyTake review desk

**Current step · 02-contract, stage 1 replaced.** Nothing to run in this repository now. The full version is built first in private code ([build order](02_contract/02_decisions/v7-01-build-order.md)). The next public step is the free app export. The [stage 1 contract](02_contract/mytake-stage-1-contract.md) and its [OpenCode prompt](03_resolve/mytake-stage-1-opencode-prompt.md) must not be run. Status is in the [checkpoint](02_contract/STATE_02.md).

Scope v7 is approved, with a changed build order. A separate v7 specification and walkthrough are not written.

**23 December 2026 · Architecture proposal.** Luisfe approved [v6 00.1 · Public self-service](02_contract/02_decisions/v6-00-1.md). A person should be able to adapt the entire campaign for their own business with public materials and their own tools. The optional waitlist introduces the AIQ suite, still before alpha.

[00 · Scope v5](01_init/01_pipeline/00-scope.md) was approved at `298bfcf6`. [01 · Trace r1](01_init/01_pipeline/01-trace.md) was approved at `866d6c20`. Their approvals cover those revisions only. [02.1 to 02.5](02_contract/02_decisions/CONTEXT.md) are selected directions. [Card 02](01_init/01_pipeline/02-contract.md) is history. Scope v7 later dropped the waitlist.

1. Read the [build order](01_init/mytake-scope-v7.md#build-order). There is no decision to make in this repository now.
2. Trace a changed row to the affected files and decisions.
3. Keep the v5 and v6 documents as history. No agent assignment, implementation or live action follows from this page.

| Stage | Read now | Evidence needed to leave |
|---|---|---|
| [01 Init](01_init/CONTEXT.md) | [Scope v7](01_init/mytake-scope-v7.md), approved · [Checkpoint](01_init/STATE_01.md) · History: [Blueprint v6](01_init/mytake-blueprint-v6.md), [Spec v6](01_init/mytake-tool-spec-v6.md), [Walkthrough r2](01_init/mytake-walkthrough-r2.md) | Done for revision 7 |
| [02 Contract](02_contract/CONTEXT.md) | [Build order note](02_contract/02_decisions/v7-01-build-order.md) · Replaced: [stage 1 contract](02_contract/mytake-stage-1-contract.md) · History: [Contract v6](02_contract/mytake-contract-v6.md) | The free app export, later |
| [03 Resolve](03_resolve/CONTEXT.md) | Replaced: [stage 1 OpenCode prompt](03_resolve/mytake-stage-1-opencode-prompt.md) · [Retired v5 handoff](03_resolve/sol-handoff.md) | A contract for the free app export |
| [04 Execute](04_execute/CONTEXT.md) | Nothing to run here | The free app export |
| [05 Test](05_test/CONTEXT.md) | Nothing to test here yet | Reproducible results and a phone trial |
| [06 Run](06_run/CONTEXT.md) | [Rehearsal](01_init/01_pipeline/06-run.md) | Separate authorization and observed results per target |
| [07 Debug](07_debug/CONTEXT.md) | [Return](01_init/01_pipeline/07-return.md) | Regression evidence, decision memo and return to Master |

The existing `takemix` directory and document filenames keep earlier review links stable. Use **MyTake** in the app and `mytake` for new outputs. Master owns any promoted runtime. The only proposed candidate sits at `04_execute/mytake/`. No runtime exists. For the next assignment read [one card](01_init/01_pipeline/README.md), obtain the human's exact decision and record its revision. Link sanitized evidence here. A changed upstream input reopens dependent decisions.

For each future approved stage, substage or selected direction, leave one concise Markdown note in [Card 02 decision notes](02_contract/02_decisions/CONTEXT.md) for code review. Revisit it when inputs change.

[Builder](../../../AGENTS.md) · [All outputs](../../CONTEXT.md) · [Review template](../../../../../_templates/review.md)
