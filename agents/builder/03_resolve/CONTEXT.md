---
type: builder-stage
stage: 03_resolve
---
# Resolve

[Builder routing](../CONTEXT.md) defines `D` as the selected dossier.

## Inputs

Accepted `D/02_contract/<tool>-contract.md` and its test cases.

## Process

Verify dependencies and rights. Propose one file owner per change, a fixture, test invocation and rollback. Escalate any contract change.

## Outputs

`D/03_resolve/<tool>-plan.md`.

## Human check

Check that each dependency and permission serves a named case. Select one first slice.
