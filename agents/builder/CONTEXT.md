---
type: builder-router
---
# Deliver one tool

To see what is being built, open [the pipeline guide](01_pipeline/CONTEXT.md) first.

Use [the output index](outputs/CONTEXT.md) to select a dossier. `D` means `agents/builder/outputs/<category>/<tool>` relative to this repository. For MyTake use [this dossier](outputs/orchestration/takemix/CONTEXT.md). A stage name in the table is also its directory under `D`.

A tool's folder name may differ from `<tool>`, the name used in its file names. MyTake's folder is `takemix` and its files say `mytake`. When a dossier's `CONTEXT.md` names other files, such as MyTake's earlier `takemix` documents, those names win.

Master is the role that coordinates work and owns promotion. An AXI command is a command-line tool made for agents. Every stage follows [the rules](rules.md).

| Stage | Result the human reads |
|---|---|
| [01_init](01_init/CONTEXT.md) | Blueprint, five-part spec and the pre-contract paper walkthrough |
| [02_contract](02_contract/CONTEXT.md) | Seven-part contract and testable boundaries |
| [03_resolve](03_resolve/CONTEXT.md) | Paths, dependencies, test plan and rollback |
| [04_execute](04_execute/CONTEXT.md) | One candidate built in separately reviewed slices |
| [05_test](05_test/CONTEXT.md) | Independent offline report |
| [06_run](06_run/CONTEXT.md) | Separately authorized rehearsal report |
| [07_debug](07_debug/CONTEXT.md) | Corrections, retest, release recommendation and return to Master |

## Where things go

| What | Path |
|---|---|
| All tools at a glance | [`01_pipeline/CONTEXT.md`](01_pipeline/CONTEXT.md) |
| Status and approvals | `D/STATUS.md` |
| Stage records | `D/<NN_stage>/` |
| Step sheets | `D/04_execute/steps/` |
| Code while building | `D/04_execute/<tool>/` |
| Code after promotion | `aiq/master/02_workbench/tools/<tool>/` |

After promotion, change the tool in its promoted home. Read that path wherever a stage says `D/04_execute/<tool>/`. Every later fix or addition starts in [07 Debug, after promotion](07_debug/CONTEXT.md#after-promotion), and is built in a separate workspace until the owner approves it.

Templates: [status](../../_templates/status.md), [tool spec](../../_templates/tool-spec.md), [contract](../../_templates/contract.md), [review](../../_templates/review.md).

## Approvals

`D/STATUS.md` is the record of approvals. For Builder work, its decision line takes the place of the review record that the workspace conventions ask for. When one decision needs more detail, fill in [the review form](../../_templates/review.md) and save it in the stage folder it covers.

Older dossiers without `STATUS.md` have their approvals in their own `CONTEXT.md` until `STATUS.md` is added. Do not invent past approvals.

Before promotion, reopen the earliest affected stage on a change. Master owns promotion. Keep one operational copy after promotion.

[Cloud](cloud/CONTEXT.md), [Workbench](workbench/CONTEXT.md) and [Guild](guild/CONTEXT.md) support internal Builder notes in [shared outputs](outputs/_shared/CONTEXT.md). For a person's story use [Master](../../aiq/master/CONTEXT.md).
