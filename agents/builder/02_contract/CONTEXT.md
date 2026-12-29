---
type: builder-stage
stage: 02_contract
---
# Contract

This stage says exactly what the tool does, what it refuses and how each claim is checked.

[Builder routing](../CONTEXT.md) defines `D` as the selected dossier. Load [the rules](../rules.md).

## Reads

- `D/01_init/<tool>-blueprint.md`
- `D/01_init/<tool>-tool-spec.md`
- The reviewed trace (the one example walked in Init).
- `D/STATUS.md`

## Steps

1. Check `D/STATUS.md`. Stop if 01 Init has no approve line for the exact revision of these files.
2. Copy [the contract template](../../../_templates/contract.md) to `D/02_contract/<tool>-contract.md`.
3. Fill all seven sections: runtime; one responsibility; inputs and outputs; interface and failures; edge cases and limits; references; verification and done.
4. For each behavior give an example input, the expected output and a test.
5. For an AXI command (a command-line tool made for agents) add flags, output channels, exit codes, limits and effects.
6. Write at least one refusal: what the tool must not do, and what the person sees instead.
7. Mark open items as open. Do not guess. Questions that change scope go back to 01.
8. Put long tables or formats in named annexes beside the contract, and link them from it.
9. [Close the stage](../rules.md#close-a-stage): summarize it in `D/STATUS.md`, update "Now" and the pipeline row, set whose turn to the owner, and stop.

## Writes

- `D/02_contract/<tool>-contract.md`
- Named annexes in `D/02_contract/`
- `D/STATUS.md` and the tool's row in [the pipeline guide](../01_pipeline/CONTEXT.md)

## Code goes here

No code in this stage.

## Done when

- [ ] All seven sections are filled or marked open.
- [ ] Every behavior has an example input, an expected output and a test.
- [ ] At least one refusal is written and testable.
- [ ] For an AXI command, flags, output channels, exit codes, limits and effects are listed.
- [ ] Annexes are named and linked.
- [ ] `D/STATUS.md` has this stage's summary, and "Now" and the pipeline row say it is the owner's turn.

## Your decision

Pick one allowed action and one refusal. Check that both have an observable test and a bounded effect.

Record approve, revise or hold in `D/STATUS.md`. No line means no approval.

Next stage: [03 Resolve](../03_resolve/CONTEXT.md).
