---
type: workspace
status: draft
---
# AIQ-Lite context hub

This folder holds the plans for designing and reviewing MyTake, the first story-sharing workflow in AIQ-Lite. It accepts a shared story or reel, takes the person's angle, makes a new picture or video and a short landing page with the source link, and defines manual sharing with anonymous counts. The [MyTake contract](../agents/builder/outputs/orchestration/takemix/02_contract/mytake-contract.md) is the rule the code follows. The app code is in the [MyTake dossier](../agents/builder/outputs/orchestration/takemix/CONTEXT.md), not here. Each working stage requires human approval before the next stage.

## Navigation

- [Master routing](master/AGENTS.md) handles specialist selection. The [story workflow](master/CONTEXT.md) defines the Cloud → Workbench → Guild sequence.
- [Handoff contract](handoff.md) describes package contents and approval.
- [Master stages](master/01_cloud/CONTEXT.md), [Workbench](master/02_workbench/CONTEXT.md), and [Guild](master/03_guild/CONTEXT.md) hold workflow contracts.
- [Specialist roster](agents/CONTEXT.md) describes role responsibilities.
- [Builder](../agents/builder/AGENTS.md) owns tool engineering.

No runtime, accounts, credentials, external integrations, or live publishing are assumed. Do not copy source code, outputs, histories, sensitive information, or approvals from other workspaces.
