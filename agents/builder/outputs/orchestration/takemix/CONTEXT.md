---
type: tool-dossier
tool: mytake
revision: 7
gate: "waiting for the owner: 02_contract and 03_resolve"
decision: pending
---
# AIQ-Lite by Luisfe · MyTake review desk

MyTake is one tool of AIQ-Lite: Builder builds it here, and the [Guild](../../../../../aiq/master/03_guild/CONTEXT.md) may use it once it works. It moved back into this folder on 28 December 2026.

**Where it stands, what comes next and whose turn it is: [STATUS.md](STATUS.md).**

| Open | When |
|---|---|
| [Status](STATUS.md) | First, always |
| [Decision record](02_contract/02_decisions/decision-log.md) | To check what was chosen |
| [Build contract](02_contract/mytake-contract.md) | Before changing behavior |
| [Step sheets](04_execute/steps/CONTEXT.md) and [OpenCode prompt](03_resolve/opencode-prompt.md) | To build the next step |
| [App](04_execute/mytake/AGENTS.md) | To read or run the code |
| [Bugs](07_debug/bugs.md) | When something breaks |

**23 December 2026 · Architecture proposal.** Luisfe approved [v6 00.1 · Public self-service](02_contract/02_decisions/v6-00-1.md). A person should be able to adapt the entire campaign for their own business with public materials and their own tools. The optional waitlist introduces the AIQ suite, still before alpha.

[00 · Scope v5](01_init/01_pipeline/00-scope.md) was approved at `298bfcf6`. [01 · Trace r1](01_init/01_pipeline/01-trace.md) was approved at `866d6c20`. Their approvals cover those revisions only. [02.1 to 02.5](02_contract/02_decisions/CONTEXT.md) are selected directions. [Card 02](01_init/01_pipeline/02-contract.md) is history. Scope v7 later dropped the waitlist.

1. Read the [status page](STATUS.md).
2. Trace a changed row of the [decision record](02_contract/02_decisions/decision-log.md) to the affected files.
3. Keep the v5 and v6 documents as history.

| Stage | Read now | Evidence needed to leave |
|---|---|---|
| [01 Init](01_init/CONTEXT.md) | [Scope v7](01_init/mytake-scope-v7.md), [tool spec](01_init/mytake-tool-spec.md) · History: [Blueprint v6](01_init/mytake-blueprint-v6.md), [Spec v6](01_init/mytake-tool-spec-v6.md), [Walkthrough r2](01_init/mytake-walkthrough-r2.md) | Done for revision 7 |
| [02 Contract](02_contract/CONTEXT.md) | [Build contract](02_contract/mytake-contract.md) and [review](02_contract/mytake-review.md) · History: [Contract v6](02_contract/mytake-contract-v6.md), [stage 1 contract](02_contract/mytake-stage-1-contract.md) | A written `approve` |
| [03 Resolve](03_resolve/CONTEXT.md) | [Plan](03_resolve/mytake-plan.md), with the step order, and [prompt](03_resolve/opencode-prompt.md) · History: [v5 handoff](03_resolve/sol-handoff.md) | A written `approve` |
| [04 Execute](04_execute/CONTEXT.md) | One step sheet and the [app](04_execute/mytake/AGENTS.md) | Each step of the milestone merged |
| [05 Test](05_test/CONTEXT.md) | Nothing yet | Reproducible results and a phone trial |
| [06 Run](06_run/CONTEXT.md) | [Rehearsal](01_init/01_pipeline/06-run.md) | Separate authorization and observed results per target |
| [07 Debug](07_debug/CONTEXT.md) | [Bugs](07_debug/bugs.md) and [return](01_init/01_pipeline/07-return.md) | Regression evidence, decision memo and return to Master |

The existing `takemix` directory and document filenames keep earlier review links stable. Use **MyTake** in the app and `mytake` for new outputs. Master owns any promoted runtime. The one candidate is at `04_execute/mytake/`. The [review cards](01_init/01_pipeline/README.md) are history. Link sanitized evidence here. A changed upstream input reopens dependent decisions.

For each future approved stage, substage or selected direction, leave one concise Markdown note in [Card 02 decision notes](02_contract/02_decisions/CONTEXT.md) for code review. Revisit it when inputs change.

[Builder](../../../AGENTS.md) · [All outputs](../../CONTEXT.md) · [Review template](../../../../../_templates/review.md)
