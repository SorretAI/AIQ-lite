---
type: builder-stage
stage: 07_debug
---
# Debug

This stage traces faults to their source, confirms the fixes and returns the result to Master.

[Builder routing](../CONTEXT.md) defines `D` as the selected dossier. Load [the rules](../rules.md).

For a tool that is already promoted, skip to [After promotion](#after-promotion).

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
8. [Close the stage](../rules.md#close-a-stage): summarize it in `D/STATUS.md`, update "Now" and the pipeline row, set whose turn to the owner, and stop.

## Writes

- `D/07_debug/<tool>-final.md`
- `D/07_debug/return-to-master-<tool>.md`
- `D/STATUS.md` and the tool's row in [the pipeline guide](../01_pipeline/CONTEXT.md)

## Code goes here

Fixes stay in `D/04_execute/<tool>/`. After a separate written yes to promotion, Master moves the code to `aiq/master/02_workbench/tools/<tool>/` and leaves a short pointer file at the old path. At promotion Master also lists the tool in `aiq/master/02_workbench/CONTEXT.md`, sets "Now" in `D/STATUS.md` to finished and moves the tool's row to Finished in [the pipeline guide](../01_pipeline/CONTEXT.md). Never keep two working copies.

## After promotion

Use this for any later work on a finished tool. It replaces the steps above. The code is in `aiq/master/02_workbench/tools/<tool>/`. Work on a branch, so the promoted copy stays usable until the owner approves the change.

1. Read `D/STATUS.md`, the contract and `D/07_debug/<tool>-final.md`.
2. Give the change a short name. Add it to Changes after promotion in `D/STATUS.md` and as the open change in the pipeline row.
3. Decide which kind it is. When unsure, treat it as an addition.
   - **Fix:** the tool does not do what its contract says. Reproduce the fault, propose the fix and wait for the owner to approve it.
   - **Addition:** the contract does not cover it yet. Write a short update in `D/02_contract/<tool>-change-<name>.md`: the new behavior, one example, one refusal and their tests. Write no code until the owner approves it on a line named `02_contract, change <name>`.
4. If the change gives the tool a second responsibility, stop and propose a new tool or version in [01 Init](../01_init/CONTEXT.md).
5. Make only that change, with its test. Note the revision to go back to.
6. A separate reviewer runs the affected contract rows and the existing tests, and does not repair.
7. A live check needs its own authorization, as in [06 Run](../06_run/CONTEXT.md).
8. Write `D/07_debug/<tool>-change-<name>.md`: what changed, results, limits and rollback.
9. [Close the stage](../rules.md#close-a-stage). The owner's approve line is named `07_debug, change <name>`. Master then accepts it into the promoted copy, clears the open change and sets "Now" back to finished.

## Done when

- [ ] Each fault is traced to its owning stage.
- [ ] Every contract row passes or is recorded as open.
- [ ] The final report has links, limits, commands and rollback.
- [ ] The return note names delivery, evidence, next owner and blockers.
- [ ] A release recommendation is written.
- [ ] `D/STATUS.md` has this stage's summary, and "Now" and the pipeline row say it is the owner's turn.

## Your decision

Master reviews the returned revision. Promotion needs a distinct decision by the owner.

Record approve, revise or hold in `D/STATUS.md`. No line means no approval.

There is no next Builder stage. Return to [Builder routing](../CONTEXT.md). Before promotion, changes reopen the earliest affected stage. After it, use [After promotion](#after-promotion).
