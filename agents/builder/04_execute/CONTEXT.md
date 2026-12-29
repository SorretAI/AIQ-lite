---
type: builder-stage
stage: 04_execute
---
# Execute

This stage builds the tool one approved slice at a time.

[Builder routing](../CONTEXT.md) defines `D` as the selected dossier. Load [the rules](../rules.md).

## Reads

- `D/03_resolve/<tool>-plan.md`
- `D/02_contract/<tool>-contract.md`
- The one approved slice, and its step sheet in `D/04_execute/steps/` if there is one.
- `D/STATUS.md`

## Steps

1. Check `D/STATUS.md`. Stop if 03 Resolve has no approve line for the exact revision of the plan, or if the owner has not named this slice. The owner names it in the "Reason, limits and next" column of the plan's approve line or of the previous slice's line. When merges approve steps, each merge also names the next slice in the plan's order. A fix slice sent back from 07 is allowed when a line names it. For later slices, the slice before must be approved too.
2. Work on that one slice only.
3. Keep the previous accepted revision. Note it so you can roll back.
4. Write the code and its tests in `D/04_execute/<tool>/`.
5. Write or update `D/04_execute/<tool>/CONTEXT.md`: what it does, how to run it, inputs, outputs, limits and one example.
6. Run the slice's tests.
7. A separate reviewer checks one positive case and one refusal case. The reviewer records findings and does not repair.
8. Return the diff, the actual check results and the gaps.
9. [Close the stage](../rules.md#close-a-stage): summarize it in `D/STATUS.md`, update "Now" and the pipeline row, set whose turn to the owner, and stop. Repeat these steps for the next slice only after the owner decides.

## Writes

- The candidate in `D/04_execute/<tool>/`
- The review in `D/04_execute/<slice>-review.md`
- `D/STATUS.md` and the tool's row in [the pipeline guide](../01_pipeline/CONTEXT.md)

## Code goes here

`D/04_execute/<tool>/`. It is the only place for code until the owner approves promotion.

## Done when

- [ ] Only the approved slice changed.
- [ ] Code, tests and the tool's `CONTEXT.md` are in the code folder.
- [ ] The slice's tests ran, and the actual results are recorded.
- [ ] A separate reviewer checked one positive and one refusal case.
- [ ] Diff, results and gaps are returned.
- [ ] `D/STATUS.md` has this stage's summary, and "Now" and the pipeline row say it is the owner's turn.

## Your decision

Inspect the file list and a negative test. Approve or return the slice before further changes.

If `D/STATUS.md` says that merges approve steps, the owner's merge approves one slice, and the agent then adds the line with the merge commit. A merge never moves the tool to the next stage.

Record approve, revise or hold in `D/STATUS.md`. No line means no approval. A slice's line names the slice, for example `04_execute, 01-shell`. The whole candidate gets its own line, `04_execute, whole candidate`. A merge can only approve a slice, never the whole candidate.

Next stage, once every planned slice has an approve line and the owner approves the whole candidate: [05 Test](../05_test/CONTEXT.md).
