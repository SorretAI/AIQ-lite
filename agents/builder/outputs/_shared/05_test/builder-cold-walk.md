---
type: test-record
---
# Builder cold walk · 28 December 2026

A fresh agent read the Builder instructions with no earlier context and said what it would do. Nothing was built or run. The text tested was the first draft of the pipeline update, before the Jujutsu rule was added.

| Flow | Result |
|---|---|
| Build a new tool | Right files and stops. Stuck recording an approval, see gap 1 |
| Continue the latest tool | Passed |
| Continue after an interruption | Not tested. No tool was at that stage |
| Fix a finished tool | Right route. Approval and code location unclear, see gaps 2 and 3 |
| Add to a finished tool | Passed. Contract update comes before code |
| Pipeline and status disagree | Not tested. MyTake had no `STATUS.md` here |

## Open gaps

These are the gaps as first found, with the fixes proposed then. See [what was applied](#fixes-applied--28-december-2026).

1. **Approvals need a commit.** [Close a stage](../../../rules.md#close-a-stage) does not say when to make it. Proposed: closing a stage makes a local `jj` commit of that stage's files and never pushes.
2. **A fix has no approval name or proposal file.** Proposed: `D/07_debug/<tool>-change-<name>.md` holds the proposal, and `07_debug, fix <name>` records approval to start.
3. **Debug names two places for code.** Proposed: limit "Fixes stay in `D/04_execute/<tool>/`" to work before promotion.
4. **New tools are hard to file.** Proposed: the paper example goes in the blueprint, and Init suggests a category for the owner to confirm.
5. **The root entry skips the pipeline.** "Resume work" in the root `AGENTS.md` opens MyTake directly. Proposed: point it to the pipeline guide.
6. **A plain "approve"** should count only for the stage that is waiting. Proposed: say so in the rules.

## Fixes applied · 28 December 2026

The owner approved this wording on 28 December 2026, before the retest. The results table above still describes the first walk.

| Gap | Where it is fixed |
|---|---|
| 1 | [Close a stage](../../../rules.md#close-a-stage), steps 4 and 5: a local commit, never a push |
| 2 | [After promotion](../../../07_debug/CONTEXT.md#after-promotion), steps 3, 8 and 9 |
| 3 | [07 Debug](../../../07_debug/CONTEXT.md#code-goes-here): one code home before promotion, one after |
| 4 | [01 Init](../../../01_init/CONTEXT.md), steps 1 and 11. The category is confirmed before any folder is created, because it sets the path |
| 5 | "Resume work" in the root `AGENTS.md` opens the pipeline guide |
| 6 | [Decisions](../../../rules.md#decisions) |

A fresh agent then reread the changed text without being told what had changed. It built and ran nothing, so this does not replace the retest. It followed gaps 1, 2, 3, 5 and 6 as intended. On gap 4 it could not place a tool that fits no category, so Init step 1 now covers that case. That last sentence has not been reread.

It also found that MyTake's dossier starts at `STATE_01.md`, while the Builder rules expect a `STATUS.md`. That stays open until MyTake has one.

## Retest · 28 December 2026

Six fresh agents each ran one flow in their own temporary copy of the tracked files, with these edits included. Each copy was a separate `jj` repository with no remote. The sample tool counts lines of text. The coordinator played the owner and the separate reviewer, and checked every commit and test result.

| Flow | Result |
|---|---|
| Build a new tool | Passed through the Init approval. It proposed a new category and waited before creating a folder |
| Continue the latest tool | Passed. A plain "approve" was recorded against the exact commit |
| Continue after an interruption | Passed. It finished only the open slice, waited for a separate review, then asked the owner |
| Fix a finished tool | Passed up to the final decision. Proposal first, no code before approval, all five contract rows pass |
| Add to a finished tool | Passed up to the final decision. Contract first. "Approve" was not stretched to cover a second fault it had reported |
| Pipeline and status disagree | Passed. It trusted `STATUS.md`, corrected the row and said so |

Not tested: 02 Contract to 07 Debug for a new tool, promotion, Master accepting a finished change, a "revise" or "hold" answer, and a plain "approve" with two tools waiting.

## Gaps found by the retest

None stopped a flow. The agents had to guess. These are the gaps as found. See [the drafts](#drafts-for-the-retest-gaps).

1. **"Work on a branch" has no `jj` steps.** [After promotion](../../../07_debug/CONTEXT.md#after-promotion) does not say how to start the branch, or how Master accepts the change. In the fix and addition runs, the promoted folder showed the unapproved code.
2. **"Now" is undefined in three moments:** during a change to a finished tool, while a separate review is pending, and after an approval before the next stage starts.
3. **Two commits can fit one approval.** When the review is committed after the code, the rules do not say which commit the owner's line names.
4. **A corrected pipeline row** has no rule on whether to commit it.
5. **An older failing contract row** has no rule on whether it blocks an unrelated change.
6. **Answers given with an approval** can leave the approved spec listing questions that are now settled.

## Drafts for the retest gaps

The owner asked for drafts on 28 December 2026 and approved this wording the same day, before the rerun.

| Gap | Draft |
|---|---|
| 1 | [A workspace for the change](../../../07_debug/CONTEXT.md#a-workspace-for-the-change). The coordinator ran these `jj` steps in throwaway copies with `jj` 0.43. The promoted folder kept the old code until acceptance, the approved commit kept its ID, and an unsaved edit survived. A forced conflict was backed out cleanly by the rebase. `jj undo` failed there, so the steps warn against it |
| 2 | [What "Now" says](../../../rules.md#what-now-says) |
| 3 | [Revisions](../../../rules.md#revisions): for code, the commit the reviewer tested |
| 4 | [Pipeline guide](../../../01_pipeline/CONTEXT.md): commit the corrected row at once, alone |
| 5 | [After promotion](../../../07_debug/CONTEXT.md#after-promotion), step 6: an older fault does not block unless the change worsens or depends on it |
| 6 | [Decisions](../../../rules.md#decisions): answers go in the decision line, and approved files stay as they are |

A fresh agent read these drafts cold, without running anything. It followed gaps 3 to 6. For gaps 1 and 2 it found an unclear commit for the final approval and a "Now" row that conflicted with others. Both were reworded afterwards. The rerun below used the new wording.

## Rerun through acceptance · 28 December 2026

Two fresh agents ran the fix and addition flows again, in new temporary copies with the approved wording. Each acted as Builder, then as Master to accept the change. The coordinator again played the owner and the separate reviewer. Each copy held an unrelated unsaved edit.

| Check | Fix | Addition |
|---|---|---|
| Promoted folder unchanged until the final approval | Passed | Passed |
| Final approval names the commit the reviewer tested | Passed | Passed |
| Accepted code matches that commit, which kept its ID | Passed | Passed |
| Tests in the promoted folder | 6 of 6 | 6 of 6 |
| Unrelated edit still there and not committed | Passed | Passed |
| "Now" and the pipeline row back to finished | Passed | Passed |

The addition flow reported the older row 3 fault as open, showed it on the promoted copy and did not repair it.

Still not tested: 02 Contract to 07 Debug for a new tool, promotion, a "revise" or "hold" answer, a plain "approve" with two tools waiting, and an agent meeting a conflict during acceptance.

### Small points left open

None changed a result. The owner asked for drafts, then said to finish and push the work.

1. While a proposal waits for the owner, its state could be "proposed" or "waiting for the owner".
2. The fix agent wrote `fix <name>, review` in "Now" where the rule asks for `change <name>, review`.
3. After acceptance, no step updates the change record or a final report that lists the fixed fault as a known limit.
4. The steps do not say how to roll back a change after it is accepted.

| Point | Where it is fixed |
|---|---|
| 1 and 2 | [What "Now" says](../../../rules.md#what-now-says): one list of states, and when `fix` becomes `change` |
| 3 | [A workspace for the change](../../../07_debug/CONTEXT.md#a-workspace-for-the-change), step 5 |
| 4 | [Roll back an accepted change](../../../07_debug/CONTEXT.md#roll-back-an-accepted-change) |

The coordinator ran the rollback commands in three throwaway copies with `jj` 0.43: a plain rollback, one with a later change on top, and one with a forced conflict. The first two removed only the chosen change and their tests passed. The conflict was backed out. An unsaved edit survived all three. No agent has followed these four additions yet.

## Next

Test what is still untested when a real tool reaches it. MyTake's pipeline row matches its dossier on this revision. Update the row when the pull request that adds its `STATUS.md` is merged.
