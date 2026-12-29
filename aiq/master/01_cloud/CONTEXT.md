---
type: workflow-stage
stage: 01_cloud
---
# Cloud · Choose one reference

## Inputs

A person's shared URL, title or text and chosen language. Use [the library story](../../../agents/builder/outputs/orchestration/takemix/archive/01_init/walkthrough.md) for the teaching run. Apply the earlier, archived [capture rules](../../../agents/builder/outputs/orchestration/takemix/archive/02_contract/takemix-contract.md#capture).

## Process

1. [Fetcher](../../agents/fetcher/CONTEXT.md) presents the candidate links. The person selects the exact reference and writes an opinion or leaves an incomplete draft.
2. [Auditor](../../agents/auditor/CONTEXT.md) separates supplied evidence, personal opinion and unknown claims. Mark an unread article unchecked. No automatic fetch.
3. Master returns the two records under the same story ID. Use only fictional inputs in the shared tree.

## Outputs

`01_cloud/output/<story-id>/` under Master contains `submission.json` and `source.md`. Use [the teaching layout](../CONTEXT.md) for the offline example.

## Human check

Confirm the exact link, source status and words the person actually supplied before [Workbench](../02_workbench/CONTEXT.md).
