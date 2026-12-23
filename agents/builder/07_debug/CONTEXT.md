---
type: builder-stage
stage: 07_debug
---
# Debug

[Builder routing](../CONTEXT.md) defines `D` as the selected dossier.

## Inputs

`D/05_test/<tool>-test-report.md`, `D/06_run/<tool>-live-report.md` or an explicit blocker, and the failing case.

## Process

Find the earliest divergence and return it to its owning stage. Link corrections, fresh checks, release limits and rollback.

## Outputs

`D/07_debug/<tool>-final.md` and `D/07_debug/return-to-master-<tool>.md`.

## Human check

Master reviews the returned revision. Promotion needs a distinct human decision.
