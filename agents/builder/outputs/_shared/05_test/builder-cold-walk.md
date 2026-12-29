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

The fixes below are proposed. The owner has not approved them.

1. **Approvals need a commit.** [Close a stage](../../../rules.md#close-a-stage) does not say when to make it. Proposed: closing a stage makes a local `jj` commit of that stage's files and never pushes.
2. **A fix has no approval name or proposal file.** Proposed: `D/07_debug/<tool>-change-<name>.md` holds the proposal, and `07_debug, fix <name>` records approval to start.
3. **Debug names two places for code.** Proposed: limit "Fixes stay in `D/04_execute/<tool>/`" to work before promotion.
4. **New tools are hard to file.** Proposed: the paper example goes in the blueprint, and Init suggests a category for the owner to confirm.
5. **The root entry skips the pipeline.** "Resume work" in the root `AGENTS.md` opens MyTake directly. Proposed: point it to the pipeline guide.
6. **A plain "approve"** should count only for the stage that is waiting. Proposed: say so in the rules.

## Next

After the owner decides, apply the fixes and retest all six flows with sample tools in a temporary copy outside the repository.

MyTake's pipeline row matches its dossier on this revision. Update the row when the pull request that adds its `STATUS.md` is merged.
