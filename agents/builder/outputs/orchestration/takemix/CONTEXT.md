---
type: tool-dossier
tool: mytake
revision: 6
gate: 01-init
decision: pending
---
# AIQ-Lite by Luisfe · MyTake review desk

**Current step · 01-init, one consolidated review of scope v6, then walkthrough r2.** Start at the [stage checkpoint](01_init/STATE_01.md). There is no v6 contract. The v5 contract is a reference, and a new one is written only after Init is approved. The [recommendations for 00.2 to 00.10, the license and the waitlist wording](01_init/mytake-tool-spec-v6.md#recommendations-awaiting-luisfe) await Luisfe and are not approved.

**23 December 2026 · Architecture proposal.** Luisfe approved [v6 00.1 · Public self-service](02_contract/02_decisions/v6-00-1.md). A person should be able to adapt the entire campaign for their own business with public materials and their own tools. The optional waitlist introduces the AIQ suite, still before alpha.

[00 · Scope v5](01_init/01_pipeline/00-scope.md) was approved at `298bfcf6`. [01 · Trace r1](01_init/01_pipeline/01-trace.md) was approved at `866d6c20`. Their approvals cover those revisions only. [02.1–02.5](02_contract/02_decisions/CONTEXT.md) are selected directions. [Card 02](01_init/01_pipeline/02-contract.md) remains pending while we revisit Init.

1. Read the current [Init inputs](01_init/CONTEXT.md). Present the consolidated scope with its recommendations, then ask for one decision.
2. Preserve approved work and trace changed inputs to the affected decisions. Obtain separate human decisions on revised scope and walkthrough.
3. Keep the v5 contract and its annexes as references. No contract acceptance, agent assignment, Resolve work, implementation or live action follows from this proposal.

| Stage | Read now | Evidence needed to leave |
|---|---|---|
| [01 Init](01_init/CONTEXT.md) | [Checkpoint](01_init/STATE_01.md) · [Blueprint v6](01_init/mytake-blueprint-v6.md) · [Spec v6](01_init/mytake-tool-spec-v6.md) · [Walkthrough r2](01_init/mytake-walkthrough-r2.md) | Review the revised scope and trace separately |
| [02 Contract](02_contract/CONTEXT.md) | [Pending v5 contract](02_contract/takemix-contract.md) · [Review sheets](02_contract/01_review/CONTEXT.md) · [Verification matrix](02_contract/acceptance.md) | Reconcile changed inputs and withhold unapproved effects |
| [03 Resolve](03_resolve/CONTEXT.md) | [Earlier handoff, unassigned](03_resolve/sol-handoff.md) | Separately assigned and reviewed `mytake-plan.md`, still unwritten |
| [04 Execute](04_execute/CONTEXT.md) | [Script and output map](02_contract/work-orders.md) | One accepted candidate, slice by slice |
| [05 Test](05_test/CONTEXT.md) | [Independent checks](01_init/01_pipeline/05-test.md) | Reproducible offline results |
| [06 Run](06_run/CONTEXT.md) | [Rehearsal](01_init/01_pipeline/06-run.md) | Separate authorization and observed results per target |
| [07 Debug](07_debug/CONTEXT.md) | [Return](01_init/01_pipeline/07-return.md) | Regression evidence, decision memo and return to Master |

The existing `takemix` directory and document filenames keep earlier review links stable. Use **MyTake** in the app and `mytake` for new outputs. Master owns any promoted runtime. The only proposed candidate sits at `04_execute/mytake/`. No runtime exists. For the next assignment read [one card](01_init/01_pipeline/README.md), obtain the human's exact decision and record its revision. Link sanitized evidence here. A changed upstream input reopens dependent decisions.

For each future approved stage, substage or selected direction, leave one concise Markdown note in [Card 02 decision notes](02_contract/02_decisions/CONTEXT.md) for code review. Revisit it when inputs change.

[Builder](../../../AGENTS.md) · [All outputs](../../CONTEXT.md) · [Review template](../../../../../_templates/review.md)
