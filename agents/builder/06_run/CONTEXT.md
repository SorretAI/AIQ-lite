---
type: builder-stage
stage: 06_run
---
# Run

This stage does one separately authorized rehearsal and records what really happened.

[Builder routing](../CONTEXT.md) defines `D` as the selected dossier. Load [the rules](../rules.md).

Passing tests do not authorize a live action.

## Reads

- `D/05_test/<tool>-test-report.md`
- The exact candidate in `D/04_execute/<tool>/`
- A separate authorization for target, time and action, recorded in `D/STATUS.md`.

## Steps

1. Check `D/STATUS.md`. Stop if 05 Test has no approve line for the exact revision.
2. Confirm the authorization matches this candidate, target, time and action. If any part is missing or differs, stop.
3. Check the scope before connecting. Check that the target is ready.
4. Do the approved action once.
5. If anything is uncertain, stop. Find out what really happened before any retry.
6. Check the result: exit state, files or screens, and quality.
7. Write sanitized evidence: no secrets, personal data or private paths.
8. [Close the stage](../rules.md#close-a-stage): summarize it in `D/STATUS.md`, update "Now" and the pipeline row, set whose turn to the owner, and stop.

## Writes

- `D/06_run/<tool>-live-report.md`: what was approved, what was done, what was observed, deviations, limits and missing proof.
- `D/STATUS.md` and the tool's row in [the pipeline guide](../01_pipeline/CONTEXT.md)

## Code goes here

No new code. Run from `D/04_execute/<tool>/` and change nothing.

## Done when

- [ ] The authorization matched the target, time and action.
- [ ] The action ran once, or the report says why it did not.
- [ ] Exit state, files or screens and quality were checked.
- [ ] Evidence is sanitized.
- [ ] Deviations, limits and missing proof are written.
- [ ] `D/STATUS.md` has this stage's summary, and "Now" and the pipeline row say it is the owner's turn.

## Your decision

Compare the receipt with the actual behavior for the approved target. Identify any missing proof.

Record approve, revise or hold in `D/STATUS.md`. No line means no approval.

Next stage: [07 Debug](../07_debug/CONTEXT.md).
