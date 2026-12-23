---
type: builder-stage
stage: 06_run
---
# Run

[Builder routing](../CONTEXT.md) defines `D` as the selected dossier.

## Inputs

`D/05_test/<tool>-test-report.md`, exact candidate and separate target, time and action authorization.

## Process

Check scope before connection. Observe the approved action once, stop on uncertainty and reconcile before any retry.

## Outputs

`D/06_run/<tool>-live-report.md` with sanitized evidence and limitations.

## Human check

Compare the receipt and the actual behavior for the approved target. Identify any missing proof.
