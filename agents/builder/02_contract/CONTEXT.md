---
type: builder-stage
stage: 02_contract
---
# Contract

[Builder routing](../CONTEXT.md) defines `D` as the selected dossier.

## Inputs

`D/01_init/<tool>-blueprint.md`, `D/01_init/<tool>-tool-spec.md` and the reviewed trace.

## Process

Specify runtime, one responsibility, I/O with examples, interface and failures, edge cases, references and verification. For an AXI command include flags, output channels, exit codes, limits and effects.

## Outputs

`D/02_contract/<tool>-contract.md` and named annexes.

## Human check

Pick one allowed action and one refusal. Check that both have an observable test and a bounded effect.
