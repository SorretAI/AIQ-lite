---
type: tool-status
---
# Status of `<tool>`

No decision line means no approval.

## Now

Where the work is and who acts next. Update it at the end of every step, together with the tool's row in `agents/builder/01_pipeline/CONTEXT.md`. The Builder rules list what to write at each moment.

| Stage | Step | Whose turn | Next action |
|---|---|---|---|
| | | | |

## Stages

State is one of: not started, working, waiting for the owner, approved, skipped by the owner. The summary is one to three short sentences on what was made, with links.

| Stage | State | Summary and files |
|---|---|---|
| 01_init | not started | |
| 02_contract | not started | |
| 03_resolve | not started | |
| 04_execute | not started | |
| 05_test | not started | |
| 06_run | not started | |
| 07_debug | not started | |

## Changes after promotion

Leave this empty until the tool is finished. Kind is fix or addition. The Builder rules list the states.

| Date | Change | Kind | State | Record |
|---|---|---|---|---|
| | | | | |

## Decisions

One line per answer from the owner: approve, revise or hold. Add it only after the owner answers. Exact commit is the one the Builder rules define: for code, the commit the reviewer tested; otherwise, the commit that closed the stage. Never edit or delete an old line.

To skip 06_run, record approve for 06_run with `skipped, no live action` under "Reason, limits and next". A fault or blocker is recorded as revise or hold, and that column names it. A stage the owner skipped counts as complete.

Merges approve single steps inside 04_execute: no

The owner can change this to yes. Then add a line after each merge, naming the merge commit. A merge never moves the tool to the next stage.

| Date | Stage or step | Exact commit | Decision | Who decided | Reason, limits and next |
|---|---|---|---|---|---|
| | | | | | |
