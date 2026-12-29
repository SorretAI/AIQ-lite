---
type: workspace
---
# Two ways through AIQ-Lite

| Unit | Start | End |
|---|---|---|
| One **tool** | [Builder](agents/builder/AGENTS.md) receives a brief | A reviewed candidate and a separate decision on promotion |
| One **story** | [Cloud](aiq/master/01_cloud/CONTEXT.md) receives a reference | [Guild](aiq/master/03_guild/CONTEXT.md) records the reviewed handoff and any observed outcomes |

[Master](aiq/master/AGENTS.md#specialist-routing) chooses the specialist and delegates using [the handoff rules](aiq/handoff.md). The [specialist roster](aiq/agents/CONTEXT.md) describes responsibilities. These roles can be followed by one human or one agent. No background workers are required.

## Working conventions

Use the Interpretable Context Methodology (ICM). For structural changes load the ICM Architect skill where available. Keep one job per folder. Number ordered stages. Put stable instructions in `CONTEXT.md`, new artifacts in their stage's designated location, and decisions beside the evidence they cover. Use lowercase kebab-case slugs and relative links. Use the [dossier approval record](agents/builder/CONTEXT.md#approvals) for Builder decisions. Use the [blank review record](_templates/review.md) for other decisions or when a Builder decision needs more detail.

Builder uses [tool-first outputs](agents/builder/outputs/CONTEXT.md). The teaching example follows Master’s three stage-local output directories. Phone drafts stay on the device. Builder's internal Cloud, Workbench and Guild never receive those drafts.

Keep instructions in `AGENTS.md`. For Claude Code, every folder with an `AGENTS.md` also has a `CLAUDE.md` containing only `@AGENTS.md`. Add both together: by default, one `CLAUDE.md` in the working folder or above it stops Claude Code from reading any `AGENTS.md` that is not imported. Link each skill Claude Code should load from `.claude/skills/` to its folder in `.agents/skills/`.

To check the map, open a stage cold, locate one input and one output, then explain who must check what. Treat a missing receipt as pending. Keep corrected versions and return dependent work for review. Before moving files, check incoming links, case collisions and outside consumers. Verify the copy before redirecting any old entry.
