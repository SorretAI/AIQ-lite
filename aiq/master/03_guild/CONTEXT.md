---
type: workflow-stage
stage: 03_guild
---
# Guild · Hand off and interpret the evidence

MyTake is the tool [Builder builds](../../../agents/builder/outputs/orchestration/takemix/STATUS.md) and Guild may use once it works.

## Inputs

Use `../02_workbench/output/<story-id>/review.json`, `media.md` and `page.md` from the same reviewed folder. Apply the earlier, archived [placement and count rules](../../../agents/builder/outputs/orchestration/takemix/archive/02_contract/page-and-placement.md).

## Process

1. [Engamemer](../../agents/engamemer/CONTEXT.md) prepares the message and the chosen attachments. Include a page only after separate publication approval and URL verification.
2. Ask the author to check the destination and exact payload before manual sharing. Record the observed outcome. An intended group remains an intention until confirmed.
3. [MAB](../../agents/mab/CONTEXT.md) distinguishes link opens, source activations and unavailable platform data. Propose a next question without automatically reposting.

## Outputs

Under `03_guild/output/<story-id>/` Master records the teaching placement as `message.txt`, `placement.json` and `counts.json`. For additional placements, give each its own `<placement-id>/` folder and retain the prior record.

## Human check

Compare the recorded effect with the evidence for this destination. Confirm each count has a source and time window, or mark it unknown.
