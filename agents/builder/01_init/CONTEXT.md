---
type: builder-stage
stage: 01_init
---
# Init

[Builder routing](../CONTEXT.md) defines `D` as the selected dossier.

## Inputs

The named request or `aiq/master/<stage>/output/handoff-to-builder-<topic>.md`, plus `D/CONTEXT.md`.

## Process

Trace one useful outcome. Identify the entry point, transformation, deployment type, prior evidence and questions for Master.

## Outputs

`D/01_init/<tool>-blueprint.md` and `D/01_init/<tool>-tool-spec.md`.

## Human check

Walk one example and identify anything the person cannot decline. Accept scope before treating the spec as binding.
