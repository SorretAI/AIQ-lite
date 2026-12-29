---
type: workflow-router
---
# Master · One story

Master chooses a specialist, accepts a bounded return and keeps one record per story. A [handoff](../handoff.md) names a revision and the next human decision. Story IDs are opaque local labels. Use only a fictional example in the public tree.

| Stage | Who and what | Illustrative outputs relative to Master |
|---|---|---|
| [01 Cloud](01_cloud/CONTEXT.md) | Fetcher receives the link. Auditor marks what is known | `01_cloud/output/<story-id>/` holds `submission.json` and `source.md` |
| [02 Workbench](02_workbench/CONTEXT.md) | WOSteward proposes copy, visuals, reel and page | `02_workbench/output/<story-id>/` holds `review.json`, `media.md` and `page.md` |
| [03 Guild](03_guild/CONTEXT.md) | Engamemer prepares a manual share. MAB interprets aggregate evidence | `03_guild/output/<story-id>/` holds `message.txt`, `placement.json` and `counts.json` for the example placement |

[All roles](../agents/CONTEXT.md) · [Library walkthrough](../../agents/builder/outputs/orchestration/takemix/archive/01_init/walkthrough.md)

Use this layout beneath the candidate’s `workspace/` for the teaching copy. Each stage reads the previous reviewed record. Keep live drafts on the phone. Builder's shared material has its own separate path.
