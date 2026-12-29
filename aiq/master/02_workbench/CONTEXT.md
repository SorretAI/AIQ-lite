---
type: workflow-stage
stage: 02_workbench
---
# Workbench · Make a version for one audience

## Inputs

Read `../01_cloud/output/<story-id>/submission.json` and `source.md` from the same approved folder. Use the earlier, archived [editing](../../../agents/builder/outputs/orchestration/takemix/archive/02_contract/takemix-contract.md#editing), then only the selected [media](../../../agents/builder/outputs/orchestration/takemix/archive/02_contract/media.md) or [page](../../../agents/builder/outputs/orchestration/takemix/archive/02_contract/page-and-placement.md) rules.

## Process

1. [WOSteward](../../agents/wosteward/CONTEXT.md) preserves the original and shows the chosen hook, wording and question together.
2. After creative approval prepare only the requested formats. For reels use the [MyTake OpenReel skill](../../../.agents/skills/mytake-openreel/SKILL.md). Keep personal style evidence local and outside story records. For the teaching example mark unused media and page options as skipped. Keep hosting and posting decisions separate.
3. Return the chosen version with approval state, credit and omissions. Use a new revision after edits.

## Outputs

Under `02_workbench/output/<story-id>/` Master records `review.json`, `media.md` and `page.md`. Reference each approved asset by revision and order.

## Human check

Compare the take and every selected derivative to the source. Approve the exact bundle or return a correction before [Guild](../03_guild/CONTEXT.md).
