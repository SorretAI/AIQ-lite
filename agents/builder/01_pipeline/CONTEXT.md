---
type: pipeline-guide
---
# What is being built

Use this catalog to resume a tool or find its next decision. Open the tool's `STATUS.md` when it exists, or its dossier `CONTEXT.md` for an older tool. The tool record governs its status. If the row disagrees, correct it, commit only this file at once with `jj commit agents/builder/01_pipeline/CONTEXT.md -m "<message>"`, and say so. A row never approves anything.

## Being built

| Tool | Stage | Whose turn | Last worked | Status |
|---|---|---|---|---|
| MyTake | 01_init | Owner | 2026-12-28 | [Dossier](../outputs/orchestration/takemix/CONTEXT.md) |

## Finished

Tools promoted to Master. Later work on them starts in [07 Debug, after promotion](../07_debug/CONTEXT.md#after-promotion).

| Tool | Open change | Whose turn | Last worked | Status |
|---|---|---|---|---|
| None yet | | | | |

Link to the tool's `STATUS.md` once it has one. Until then, link to its dossier. Init adds the row. [Closing a stage](../rules.md#close-a-stage) updates it. Master moves it to Finished at promotion.

## Continue a tool

1. If the owner names a tool, use that row. If they say "the latest tool", take the row under Being built with the newest "Last worked" date. If two share that date, ask which one.
2. Open its status or older dossier. Read the current assignment, stage summaries and latest recorded decisions.
3. Tell the owner the tool, its stage, what is done and the next action.
4. If it is the owner's turn, ask for that decision and stop.
5. If it is the Reviewer's turn, arrange the separate review first. The writer never does it.
6. Otherwise open that stage in [Builder routing](../CONTEXT.md) and read only the inputs it names.

For a fix or an addition to a finished tool, open its status, then [07 Debug, after promotion](../07_debug/CONTEXT.md#after-promotion).

## Work on the Builder itself

The [cold walk](../outputs/_shared/05_test/builder-cold-walk.md) lists open gaps in these instructions and the next retest.

## Earlier links

The historical [`output/`](output/) shortcut points to the [original MyTake review cards](../outputs/orchestration/takemix/01_init/01_pipeline/README.md). Use the MyTake row above for its current assignment.
