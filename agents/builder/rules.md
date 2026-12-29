---
type: builder-rules
---
# Builder rules

Every stage follows these. A stage file may add to them.

## Files

- Write only where the current stage says.
- Read the inputs the stage names. Do not search widely.
- Never overwrite earlier evidence. Save a new revision beside it, for example with a `-v2` suffix.
- Keep one working copy of the code. The only exception is [a workspace for a change](07_debug/CONTEXT.md#a-workspace-for-the-change) to a finished tool, until it is accepted.

## Code

- Pin dependencies to exact versions and check their license and rights.
- Pass command arguments as a list. Never build a shell string from input.
- Put a time limit on every outside command and request.
- Do not delete partial results when something fails.
- Stop only processes that the tool or your run started.
- Keep error messages short and free of secrets.

## Safety

- Never open or copy secrets or credentials.
- Keep secrets, credentials, personal data and private paths out of files and logs.
- Use fictional examples.
- A live action, publishing, spending, hardware use and promotion each need their own approval.

## Revisions

- Commit when you [close a stage](#close-a-stage), before the owner reviews. Commit code before a separate review too, so the reviewer has an exact revision.
- The exact revision is the commit the decision line names. For code, it is the commit the reviewer tested. For everything else, it is the commit that closed the stage. Later commits may add only records: reviews, results, `STATUS.md` and the pipeline guide. If the code changes, it needs a new review and the new commit.
- The latest decision line for a stage or step wins.
- If a file has several revisions, read the one the latest approve line names.
- When you update "Now" in `STATUS.md`, update the Stages table and the pipeline row too. A change to a finished tool is [recorded differently](#what-now-says).

## Close a stage

Do this when a stage or slice is ready for the owner, and whenever you stop partway.

1. In `D/STATUS.md`, write the stage's summary in the Stages table: one to three short sentences on what was made, with links to the files. For a change to a finished tool, write it in Changes after promotion instead.
2. Update "Now": stage, step, whose turn and next action. If you stopped partway, say what is left.
3. Update the tool's row in [the pipeline guide](01_pipeline/CONTEXT.md): stage, whose turn and today's date.
4. Commit this stage's files, `D/STATUS.md` and the pipeline guide on this computer: `jj commit <paths> -m "<message>"`. Name every path. Never push as part of closing.
5. Give the owner the [exact revision](#revisions) their decision line will name. `jj log -r @- --no-graph -T commit_id` shows the commit you just made. For code, give the commit the reviewer tested.
6. Stop. The next stage starts only after the owner approves this one.

When the owner answers, add the decision line, then update "Now" and the pipeline row again. Commit those two files the same way before starting other work.

## What "Now" says

"Whose turn" is Owner, Builder, Reviewer, Master or Nobody. The pipeline row always matches.

| Moment | Stage | Step | Whose turn |
|---|---|---|---|
| Working | the current stage | the step or slice | Builder |
| Waiting for a separate review | the current stage | `<step>, review` | Reviewer |
| Waiting for a decision | the current stage | the step or slice | Owner |
| Approved, next stage or slice not started | the next stage, or `04_execute` for a slice | not started, with the slice's name if there is one | Builder |
| Change approved, not yet accepted | `07_debug` | `accept <name>` | Master |
| Rollback asked for, then approved | `07_debug` | `rollback <name>` | Owner, then Master |
| Finished, no open change | finished | none | Nobody |

For a change to a finished tool, the stage is always `07_debug`, even while its contract update waits. The step is `fix <name>` only until the owner approves the fix proposal. After that, and for an addition from the start, it is `change <name>`, so its review is `change <name>, review`. Whose turn follows the table. Leave the Stages table alone and keep the pipeline row under Finished. Write the change's summary and links in Changes after promotion. Its state is one of:

- **drafting:** the proposal is being written.
- **waiting for the owner:** any decision is due, on the proposal or on the finished work.
- **building** or **in review:** the start was approved.
- **approved:** the finished work was approved, and Master has not accepted it yet.
- **accepted**, **rolled back** or **dropped:** closed.

## Decisions

- A passing check, a finished file, a merge or silence never advances a stage.
- A plain "approve" counts only for the one stage, step or change you just asked the owner about, and only if "Now" shows it is waiting for them. If more than one is waiting and it is unclear which they mean, ask.
- A blanket approval names the stages it covers.
- Never edit an approved file to add answers the owner gave with the approval. Write them in that approval's decision line. The next stage's file states them as settled, and they win over the open question in the approved file. If an answer changes the scope or an approved behavior, tell the owner, save a new revision and ask again.
- A hold stops the work that depends on it. Other authorized work may continue.
- Add a decision line only after the owner answers, or after a merge when `D/STATUS.md` says merges approve steps. Never decide on their behalf.
- If a dossier has no `STATUS.md`, read its approvals in its `CONTEXT.md`, then create `STATUS.md` from [the template](../../_templates/status.md). Copy only approvals you can point to.

## Reporting

- Report actual results, including failures and skips.
- Say what was not checked.
- Separate what you observed from what you assumed.
