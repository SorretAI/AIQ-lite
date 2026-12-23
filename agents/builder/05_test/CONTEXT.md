---
type: builder-stage
stage: 05_test
---
# Test

[Builder routing](../CONTEXT.md) defines `D` as the selected dossier.

## Inputs

`D/04_execute/<tool>/`, `D/03_resolve/<tool>-plan.md` and the contract matrix.

## Process

An independent reviewer uses isolated fixtures. Compare observed and expected effects. Separate failures, skips and mocks.

## Outputs

`D/05_test/<tool>-test-report.md` with exact revision and commands.

## Human check

Reproduce a case and decide whether to authorize one named rehearsal.
