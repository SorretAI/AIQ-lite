---
type: builder-stage
stage: 05_test
---
# Test

This stage checks offline, with someone other than the writer, that the candidate meets the contract.

[Builder routing](../CONTEXT.md) defines `D` as the selected dossier. Load [the rules](../rules.md).

## Reads

- The candidate in `D/04_execute/<tool>/`
- `D/03_resolve/<tool>-plan.md`
- The test cases in `D/02_contract/<tool>-contract.md` and its annexes.
- `D/STATUS.md`

## Steps

1. Check `D/STATUS.md`. Stop unless there is an approve line for `04_execute, whole candidate` at the exact revision.
2. Confirm you are an independent reviewer, not the writer. Use isolated fixtures and no live services.
3. Record the exact revision under test.
4. Run the exact test command named in the plan.
5. Check every contract row: normal, invalid input, edge and interruption. Compare observed and expected effects.
6. Confirm that each refusal has no side effect.
7. Run the lint and build checks the plan names.
8. For AXI commands check that help and version work without dependencies, exit codes and output channels match, and a dry run writes nothing.
9. Separate passes, failures, skips and mocks.
10. Send each fault to the stage that caused it. Do not repair it here.
11. Write the report.
12. [Close the stage](../rules.md#close-a-stage): summarize it in `D/STATUS.md`, update "Now" and the pipeline row, set whose turn to the owner, and stop.

## Writes

- `D/05_test/<tool>-test-report.md`: revision, commands, results per contract row, deviations, and what was mocked or not tested.
- `D/STATUS.md` and the tool's row in [the pipeline guide](../01_pipeline/CONTEXT.md)

## Code goes here

No new code. Read `D/04_execute/<tool>/` and change nothing.

## Done when

- [ ] The revision and exact commands are recorded.
- [ ] Every contract row has a result or a stated reason it was not tested.
- [ ] Refusals were checked for side effects.
- [ ] Passes, failures, skips and mocks are separate.
- [ ] Each fault names the stage that owns it.
- [ ] `D/STATUS.md` has this stage's summary, and "Now" and the pipeline row say it is the owner's turn.

## Your decision

Reproduce one case. Decide whether to authorize one named rehearsal: its target, time and action. If the tool has no live action to rehearse, the owner can skip 06. To skip it, record approve for 06_run with `skipped, no live action` under "Reason, limits and next". A fault or blocker is recorded as revise or hold, and that column names it.

Record approve, revise or hold in `D/STATUS.md`. No line means no approval.

Next stage: [06 Run](../06_run/CONTEXT.md). If there are faults or a blocker, or 06 is skipped, go to [07 Debug](../07_debug/CONTEXT.md).
