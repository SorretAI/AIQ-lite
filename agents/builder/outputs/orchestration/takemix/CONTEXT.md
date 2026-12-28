---
type: tool-dossier
tool: mytake
revision: 7
gate: 02-contract
decision: pending
---
# AIQ-Lite by Luisfe · MyTake review desk

**Current step · 02-contract, stage 1 contract pending.** On 28 December 2026 Luisfe approved [scope v7](01_init/mytake-scope-v7.md) ([note](02_contract/02_decisions/v7-00-scope.md)). Read the [stage 1 contract](02_contract/mytake-stage-1-contract.md). Its [OpenCode prompt](03_resolve/mytake-stage-1-opencode-prompt.md) runs only after approval. Status is in the [checkpoint](02_contract/STATE_02.md).

Scope v7 is approved. A separate v7 specification and walkthrough are not written. Each stage contract carries its own short walkthrough for review.

**23 December 2026 · Architecture proposal.** Luisfe approved [v6 00.1 · Public self-service](02_contract/02_decisions/v6-00-1.md). A person should be able to adapt the entire campaign for their own business with public materials and their own tools. The optional waitlist introduces the AIQ suite, still before alpha.

[00 · Scope v5](01_init/01_pipeline/00-scope.md) was approved at `298bfcf6`. [01 · Trace r1](01_init/01_pipeline/01-trace.md) was approved at `866d6c20`. Their approvals cover those revisions only. [02.1 to 02.5](02_contract/02_decisions/CONTEXT.md) are selected directions. [Card 02](01_init/01_pipeline/02-contract.md) is history. Scope v7 later dropped the waitlist.

1. Read the [stage 1 contract](02_contract/mytake-stage-1-contract.md), then ask for one decision: approve, revise or hold.
2. Trace a changed row to the affected files and decisions.
3. Keep the v5 and v6 documents as history. No agent assignment, implementation or live action follows from this page.

| Stage | Read now | Evidence needed to leave |
|---|---|---|
| [01 Init](01_init/CONTEXT.md) | [Scope v7](01_init/mytake-scope-v7.md), approved · [Checkpoint](01_init/STATE_01.md) · History: [Blueprint v6](01_init/mytake-blueprint-v6.md), [Spec v6](01_init/mytake-tool-spec-v6.md), [Walkthrough r2](01_init/mytake-walkthrough-r2.md) | Done for revision 7 |
| [02 Contract](02_contract/CONTEXT.md) | [Stage 1 contract](02_contract/mytake-stage-1-contract.md) · History: [Contract v6](02_contract/mytake-contract-v6.md) | One human decision on stage 1 |
| [03 Resolve](03_resolve/CONTEXT.md) | [Stage 1 OpenCode prompt](03_resolve/mytake-stage-1-opencode-prompt.md) · [Retired v5 handoff](03_resolve/sol-handoff.md) | Approved contract on master. The contract is the stage 1 plan |
| [04 Execute](04_execute/CONTEXT.md) | [Stage 1 slices](02_contract/mytake-stage-1-contract.md) | One candidate, four slices, reviewed by Luisfe |
| [05 Test](05_test/CONTEXT.md) | [Tests S1-01 to S1-14](02_contract/mytake-stage-1-contract.md) | Reproducible results and a phone trial |
| [06 Run](06_run/CONTEXT.md) | [Rehearsal](01_init/01_pipeline/06-run.md) | Separate authorization and observed results per target |
| [07 Debug](07_debug/CONTEXT.md) | [Return](01_init/01_pipeline/07-return.md) | Regression evidence, decision memo and return to Master |

The existing `takemix` directory and document filenames keep earlier review links stable. Use **MyTake** in the app and `mytake` for new outputs. Master owns any promoted runtime. The only proposed candidate sits at `04_execute/mytake/`. No runtime exists. For the next assignment read [one card](01_init/01_pipeline/README.md), obtain the human's exact decision and record its revision. Link sanitized evidence here. A changed upstream input reopens dependent decisions.

For each future approved stage, substage or selected direction, leave one concise Markdown note in [Card 02 decision notes](02_contract/02_decisions/CONTEXT.md) for code review. Revisit it when inputs change.

[Builder](../../../AGENTS.md) · [All outputs](../../CONTEXT.md) · [Review template](../../../../../_templates/review.md)
