---
type: builder-rules
---
# Builder rules

Every stage follows these. A stage file may add to them.

## Files

- Write only where the current stage says.
- Read the inputs the stage names. Do not search widely.
- Never overwrite earlier evidence. Save a new revision beside it, for example with a `-v2` suffix.
- Keep one working copy of the code.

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

- Commit the stage's files with `jj commit <paths>` before handing over, as the root `AGENTS.md` says. The exact revision is the commit that holds the files the owner reviewed. Later commits that change only `STATUS.md` don't matter.
- The latest decision line for a stage or step wins.
- If a file has several revisions, read the one the latest approve line names.
- When you update "Now" in `STATUS.md`, update the Stages table and the pipeline row too.

## Close a stage

Do this when a stage or slice is ready for the owner, and whenever you stop partway.

1. In `D/STATUS.md`, write the stage's summary in the Stages table: one to three short sentences on what was made, with links to the files.
2. Update "Now": stage, step, whose turn and next action. If you stopped partway, say what is left.
3. Update the tool's row in [the pipeline guide](01_pipeline/CONTEXT.md): stage, whose turn and today's date.
4. Stop. The next stage starts only after the owner approves this one.

When the owner answers, add the decision line, then update "Now" and the pipeline row again before starting other work.

## Decisions

- A passing check, a finished file, a merge or silence never advances a stage.
- A blanket approval names the stages it covers.
- A hold stops the work that depends on it. Other authorized work may continue.
- Add a decision line only after the owner answers, or after a merge when `D/STATUS.md` says merges approve steps. Never decide on their behalf.
- If a dossier has no `STATUS.md`, read its approvals in its `CONTEXT.md`, then create `STATUS.md` from [the template](../../_templates/status.md). Copy only approvals you can point to.

## Reporting

- Report actual results, including failures and skips.
- Say what was not checked.
- Separate what you observed from what you assumed.
