---
type: builder-router
---
# Deliver one tool

Use [the output index](outputs/CONTEXT.md) to select a dossier. `D` means `agents/builder/outputs/<category>/<tool>` relative to this repository. Use the [pipeline guide](01_pipeline/CONTEXT.md) to resume an existing tool. Each stage name below also names its artifact directory under `D`.

A tool's folder name may differ from `<tool>`, the name used in its file names. MyTake's folder is `takemix` and its files say `mytake`. When a dossier's `CONTEXT.md` names other files, such as MyTake's earlier `takemix` documents, those names win.

Master is the role that coordinates work and owns promotion. An AXI command is a command-line tool made for agents. Every stage follows [the rules](rules.md).

| Stage | Purpose | Key inputs | Output location | Checkpoint |
|---|---|---|---|---|
| [01_init](01_init/CONTEXT.md) | Establish one outcome and its scope | Brief or direct request, dossier if present, named references | Blueprint, five-part tool spec and paper walkthrough in `D/01_init/` | Owner reviews scope and the walkthrough as required. Contract uses the accepted revision. |
| [02_contract](02_contract/CONTEXT.md) | Specify observable behavior, effects and refusals | Accepted blueprint, spec and trace, applicable interface reference | `D/02_contract/<tool>-contract.md` and named annexes | Reviewer traces an allowed case and a refusal to checks. Owner decides on the exact contract revision. |
| [03_resolve](03_resolve/CONTEXT.md) | Plan files, dependencies, tests and rollback | Exact accepted contract, its cases and the assignment | `D/03_resolve/<tool>-plan.md` | Owner decides on the plan and identifies the first authorized slice. |
| [04_execute](04_execute/CONTEXT.md) | Build one authorized slice | Accepted plan, contract and slice assignment | Candidate in `D/04_execute/<tool>/`, review in `D/04_execute/` | Independent reader checks the diff and a refusal. Owner approves each planned slice, then approves the exact whole-candidate revision separately before Test. |
| [05_test](05_test/CONTEXT.md) | Verify the candidate offline | Exact owner-approved whole candidate, plan and contract test cases | `D/05_test/<tool>-test-report.md` | Independent reviewer reproduces cases and reports failures, skips and mocks. Owner decides on any rehearsal. |
| [06_run](06_run/CONTEXT.md) | Rehearse one approved target | Offline report, exact candidate and separate target-specific approval | `D/06_run/<tool>-live-report.md` | Compare the observed outcome with the authorized action and record any blocker. |
| [07_debug](07_debug/CONTEXT.md) | Repair the earliest failure, retest and return | Test and run evidence, or the decision naming the fault, blocker or skip | `D/07_debug/<tool>-final.md` and `D/07_debug/return-to-master-<tool>.md` | Builder returns evidence and rollback information. Master owns promotion after the separate human decision. |

## Where things go

| What | Path |
|---|---|
| Status and approvals | `D/STATUS.md` |
| Stage records | `D/<NN_stage>/` |
| Step sheets | `D/04_execute/steps/` |
| Code while building | `D/04_execute/<tool>/` |
| Code after promotion | `aiq/master/02_workbench/tools/<tool>/` |

After promotion, change the tool in its promoted home. Read that path wherever a stage says `D/04_execute/<tool>/`. Every later fix or addition starts in [07 Debug, after promotion](07_debug/CONTEXT.md#after-promotion), and is built in a separate workspace until the owner approves it.

Templates: [status](../../_templates/status.md), [tool spec](../../_templates/tool-spec.md), [contract](../../_templates/contract.md), [review](../../_templates/review.md).

## Approvals

`D/STATUS.md` is the record of approvals. For Builder work, its decision line takes the place of the review record that the workspace conventions ask for. When one decision needs more detail, fill in [the review form](../../_templates/review.md) and save it in the stage folder it covers.

Use the human decision for the exact input revision before starting dependent work. Older dossiers without `STATUS.md` have their approvals in their own `CONTEXT.md` until `STATUS.md` is added. Treat a missing decision for the revision as pending.

Before promotion, reopen the earliest affected stage on a change. Master owns promotion. Keep one operational copy after promotion.

[Cloud](cloud/CONTEXT.md), [Workbench](workbench/CONTEXT.md) and [Guild](guild/CONTEXT.md) support internal Builder notes in [shared outputs](outputs/_shared/CONTEXT.md). For a person's story use [Master](../../aiq/master/CONTEXT.md).
