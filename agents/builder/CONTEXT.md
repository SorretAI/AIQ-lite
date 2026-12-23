---
type: builder-router
---
# Deliver one tool

Use [the output index](outputs/CONTEXT.md) to select a dossier. `D` means `agents/builder/outputs/<category>/<tool>` relative to this repository. For MyTake use [this dossier](outputs/orchestration/takemix/CONTEXT.md). A stage name in the table is also its directory under `D`.

| Stage | Result the human reads |
|---|---|
| [01_init](01_init/CONTEXT.md) | Blueprint, five-part spec and the [pre-contract paper walkthrough](outputs/orchestration/takemix/01_init/01_pipeline/README.md) |
| [02_contract](02_contract/CONTEXT.md) | Seven-part contract and testable boundaries |
| [03_resolve](03_resolve/CONTEXT.md) | Paths, dependencies, test plan and rollback |
| [04_execute](04_execute/CONTEXT.md) | One candidate built in separately reviewed slices |
| [05_test](05_test/CONTEXT.md) | Independent offline report |
| [06_run](06_run/CONTEXT.md) | Separately authorized rehearsal report |
| [07_debug](07_debug/CONTEXT.md) | Corrections, retest, release recommendation and return to Master |

Record decisions using [the review form](../../_templates/review.md). Reopen the earliest affected stage on a change. Master owns promotion. Keep one operational copy after promotion.

[Cloud](cloud/CONTEXT.md), [Workbench](workbench/CONTEXT.md) and [Guild](guild/CONTEXT.md) support internal Builder notes in [shared outputs](outputs/_shared/CONTEXT.md). For a person's story use [Master](../../aiq/master/CONTEXT.md).
