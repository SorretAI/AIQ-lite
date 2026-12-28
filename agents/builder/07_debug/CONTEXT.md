---
type: builder-stage
stage: 07_debug
---
# Debug

This stage traces faults to their source, confirms the fixes and returns the result to Master.

[Builder routing](../CONTEXT.md) defines `D` as the selected dossier. Load [the rules](../rules.md).

## Reads

- `D/05_test/<tool>-test-report.md`
- `D/06_run/<tool>-live-report.md`, or the latest decision line that skips 06 or names a fault or blocker.
- The failing case, if there is one.
- `D/STATUS.md`

## Steps

1. Check `D/STATUS.md`. Stop unless the latest 06_run line is approve (done or skipped), or a line names a fault or blocker.
2. For each fault, find the earliest point where it differs from the contract or plan. A fault goes back to the stage that owns it.
3. For a code fault, propose a named fix slice. The owner approves it in `D/STATUS.md`. It is built in [04 Execute](../04_execute/CONTEXT.md), the whole candidate is approved again, and 05 runs again on the new revision.
4. Only if a live check is affected, run 06 again with a new authorization. Then repeat until every contract row passes or is recorded as open.
5. Write the final report: links to the files, contract, plan, test report and live report; corrections and fresh checks; known limits; exact commands to run and test again; rollback.
6. Write the return note for Master (the role that coordinates work): what was delivered, the evidence, the next owner and the blockers.
7. Recommend release or not, and say why.
8. Update "Now" in `D/STATUS.md`, set whose turn to the owner, and stop.

## Writes

- `D/07_debug/<tool>-final.md`
- `D/07_debug/return-to-master-<tool>.md`
- `D/STATUS.md`

## Code goes here

Fixes stay in `D/04_execute/<tool>/`. After a separate written yes to promotion, Master moves the code to `aiq/master/02_workbench/tools/<tool>/` and leaves a short pointer file at the old path. At promotion Master also lists the tool in `aiq/master/02_workbench/CONTEXT.md`. Never keep two working copies.

## Done when

- [ ] Each fault is traced to its owning stage.
- [ ] Every contract row passes or is recorded as open.
- [ ] The final report has links, limits, commands and rollback.
- [ ] The return note names delivery, evidence, next owner and blockers.
- [ ] A release recommendation is written.
- [ ] "Now" in `D/STATUS.md` says it is the owner's turn.

## Your decision

Master reviews the returned revision. Promotion needs a distinct decision by the owner.

Record approve, revise or hold in `D/STATUS.md`. No line means no approval.

There is no next Builder stage. Return to [Builder routing](../CONTEXT.md). Changes reopen the earliest affected stage.
