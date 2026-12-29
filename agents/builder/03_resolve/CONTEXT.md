---
type: builder-stage
stage: 03_resolve
---
# Resolve

This stage turns the accepted contract into a build plan: dependencies, files, slices, tests and rollback.

[Builder routing](../CONTEXT.md) defines `D` as the selected dossier. Load [the rules](../rules.md).

## Reads

- The accepted `D/02_contract/<tool>-contract.md` and its annexes.
- The contract's test cases.
- `D/STATUS.md`

## Steps

1. Check `D/STATUS.md`. Stop if 02 Contract has no approve line for the exact revision of the contract.
2. Check each dependency: it exists, its license and rights allow this use, and its exact version is known. Pin it.
3. Name each permission the tool needs and the contract case it serves.
4. Lay out the files under `D/04_execute/<tool>/`. Give each file or change one owner.
5. Split the build into small ordered slices. For each, write what it changes and its test.
6. Name the exact test command and a fixture (fixed sample data for tests).
7. Name the rollback: how to return to the last accepted revision.
8. List the risks and which rule in [the rules](../rules.md) covers each.
9. Send any contract change back to 02. Do not change the contract here.
10. [Close the stage](../rules.md#close-a-stage): summarize it in `D/STATUS.md`, update "Now" and the pipeline row, set whose turn to the owner, and stop.
11. After the owner accepts a plan with many slices, write one step sheet per slice in `D/04_execute/steps/`, named `NN-<slice>.md`, with the same six headings as this file. The owner approves a sheet when they name its slice in 04.

## Writes

- `D/03_resolve/<tool>-plan.md`
- Step sheets in `D/04_execute/steps/`, only after the plan is accepted.
- `D/STATUS.md` and the tool's row in [the pipeline guide](../01_pipeline/CONTEXT.md)

## Code goes here

No code in this stage. Plan the layout for `D/04_execute/<tool>/`.

## Done when

- [ ] Every dependency has a checked license and a pinned version.
- [ ] Every file or change has one owner.
- [ ] Slices are ordered, and each has its test.
- [ ] The test command, fixture and rollback are named.
- [ ] Risks are listed with the rule that covers them.
- [ ] `D/STATUS.md` has this stage's summary, and "Now" and the pipeline row say it is the owner's turn.

## Your decision

Check that each dependency and permission serves a named case. Select one first slice.

Record approve, revise or hold in `D/STATUS.md`. No line means no approval.

Next stage: [04 Execute](../04_execute/CONTEXT.md).
