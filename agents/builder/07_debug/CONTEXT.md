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
- After promotion: `D/07_debug/<tool>-change-<name>.md`, and for an addition also `D/02_contract/<tool>-change-<name>.md`
- `D/STATUS.md` and the tool's row in [the pipeline guide](../01_pipeline/CONTEXT.md)

## Code goes here

Before promotion, fixes go in `D/04_execute/<tool>/`. After promotion, they go in `aiq/master/02_workbench/tools/<tool>/`.

After a separate written yes to promotion, Master moves the code to `aiq/master/02_workbench/tools/<tool>/` and leaves a short pointer file at the old path. At promotion Master also lists the tool in `aiq/master/02_workbench/CONTEXT.md`, sets "Now" in `D/STATUS.md` to finished and moves the tool's row to Finished in [the pipeline guide](../01_pipeline/CONTEXT.md). Never keep two working copies.

## After promotion

Use this for any later work on a finished tool. It replaces the steps above. The code is in `aiq/master/02_workbench/tools/<tool>/`. Build each change in [its own workspace](#a-workspace-for-the-change), so the promoted copy stays as it is until the owner approves the finished change.

1. Read `D/STATUS.md`, the contract and `D/07_debug/<tool>-final.md`.
2. Give the change a short name. Add it to Changes after promotion in `D/STATUS.md` and as the open change in the pipeline row.
3. Decide which kind it is. When unsure, treat it as an addition.
   - **Fix:** the tool does not do what its contract says. Reproduce the fault. Write the proposal in `D/07_debug/<tool>-change-<name>.md`: the fault, how to reproduce it, the contract row it breaks, the fix and its test. Change no code until the owner approves it on a line named `07_debug, fix <name>`.
   - **Addition:** the contract does not cover it yet. Write a short update in `D/02_contract/<tool>-change-<name>.md`: the new behavior, one example, one refusal and their tests. Write no code until the owner approves it on a line named `02_contract, change <name>`.

   Either way, [close the stage](../rules.md#close-a-stage) with the proposal so the owner has a commit to approve.
4. If the change gives the tool a second responsibility, stop and propose a new tool or version in [01 Init](../01_init/CONTEXT.md).
5. After the approval is recorded and committed, open [a workspace for the change](#a-workspace-for-the-change). Make only that change there, with its test, and commit it. Note the revision to go back to.
6. A separate reviewer runs every contract row and the existing tests on that commit, in the workspace, and does not repair. A row that already failed blocks the change only if the change makes it worse or depends on it. To show it is older, run the row on the promoted copy too. Record it as open, tell the owner when you ask for approval, and offer a separate fix. Do not repair it here.
7. A live check needs its own authorization, as in [06 Run](../06_run/CONTEXT.md).
8. Record the result in `D/07_debug/<tool>-change-<name>.md`: what changed, results, limits and rollback. For a fix, add it below the approved proposal and leave the proposal as it was.
9. [Close the stage](../rules.md#close-a-stage). The owner's approve line for the finished work, fix or addition, is named `07_debug, change <name>`. It names the commit the reviewer tested in the workspace, not the commit that holds the records. The earlier line only allowed the work to start. This line also allows Master to accept that commit, so no second promotion approval is needed. Master then [accepts it](#a-workspace-for-the-change) into the promoted copy, clears the open change and sets "Now" back to finished.

### A workspace for the change

A `jj` workspace is a second folder on the same repository. The change's code lives there. Its records (`D/STATUS.md`, the pipeline guide, the proposal and the result) stay in the main folder.

1. **Open it** from the main folder, beside the repository and never inside it: `jj workspace add ../<main folder>-change-<name> --name change-<name> -r @-`. `<main folder>` is the main folder's own name.
2. **Build and commit there**, in the same `aiq/master/02_workbench/tools/<tool>/` path: `jj commit <paths> -m "<message>"`. Plain Git does not work in this folder, so check it with `jj status`.
3. **Accept it** only after the owner approves `07_debug, change <name>`. From the main folder, note the current commit from `jj log -r @- --no-graph -T commit_id`. Then run `jj rebase -r @ -o @- -o <approved commit>`. This adds the approved commit without changing its ID and keeps unsaved edits in the main folder.
4. **Check it.** Run the tool's tests in the promoted folder. If `jj status` shows a conflict or a test fails, back out with `jj rebase -r @ -o <noted commit>`, tell the owner and stop. Do not use `jj undo`: it can reverse a later save instead.
5. **Record it.** Add the acceptance date to the change record. Under "Changes since this report" at the end of `D/07_debug/<tool>-final.md`, add one line: the date, the change, any known limit it closes or opens, and a link to the record. Leave the text above as it was. Update `D/STATUS.md` and the pipeline guide, then commit these four files.
6. **Close it.** Run `jj workspace forget change-<name>`. Tell the owner the extra folder can go. Do not delete it yourself.

If the owner answers revise, continue in the same workspace. If they answer hold, leave it as it is. Nothing reaches the promoted folder in either case.

### Roll back an accepted change

Use this when an accepted change has to come out. Later changes stay. It needs the owner's yes, recorded as `07_debug, rollback <name>` with the commit being taken out. If the owner asked for this rollback by name, that is the yes.

1. From the main folder, note the current commit from `jj log -r @- --no-graph -T commit_id`.
2. Run `jj revert -r '<go back to>..<approved commit>' --insert-before @`. `<go back to>` is the revision noted before the change was built, and `<approved commit>` is the one the owner approved. This adds the reverse as a new commit. It erases no history and keeps unsaved edits.
3. Run `jj status` and the tool's tests in the promoted folder. If other changes were accepted since, a separate reviewer also runs every contract row.
4. If there is a conflict or a test fails, back out: note the newest reverse commit from `jj log -r @- --no-graph -T commit_id`, run `jj rebase -r @ -o <noted commit>`, then `jj abandon '<noted commit>..<newest reverse commit>'`. Tell the owner and stop.
5. Record it in the same four files as an acceptance, and set the change's state to rolled back. The fault a fix had closed is open again. The contract update of an addition no longer applies.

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
