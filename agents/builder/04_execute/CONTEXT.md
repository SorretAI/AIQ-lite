---
type: builder-stage
stage: 04_execute
---
# Execute

[Builder routing](../CONTEXT.md) defines `D` as the selected dossier.

## Inputs

`D/03_resolve/<tool>-plan.md`, `D/02_contract/<tool>-contract.md` and explicit scope for one slice.

## Process

Implement only that slice and its tests. Preserve the previous accepted revision. Return the diff, actual checks and gaps.

## Outputs

Candidate in `D/04_execute/<tool>/` with its own context and review evidence in `D/04_execute/`.

## Human check

Inspect the file list and a negative test. Approve or return the slice before further changes.
