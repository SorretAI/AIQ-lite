# Master · AIQ-Lite

Master routes work to one specialist and takes the reviewed result back into the story or tool record. Match the task to a signal and open the role's entry.

## Specialist routing

| Task / signal | Go to | Read first |
|---|---|---|
| Find a dated signal, news reference or source | `../agents/fetcher/` | [Fetcher](../agents/fetcher/CONTEXT.md) |
| Verify a claim, quotation or attribution | `../agents/auditor/` | [Auditor](../agents/auditor/CONTEXT.md) |
| Write story copy, make a card, storyboard a reel or package a page | `../agents/wosteward/` | [WOSteward](../agents/wosteward/CONTEXT.md) |
| Prepare an approved share, record a placement or collect aggregate results | `../agents/engamemer/` | [Engamemer](../agents/engamemer/CONTEXT.md) |
| Design, build, test or debug a tool, including a feature that makes reels | `../../agents/builder/` | [Builder](../../agents/builder/AGENTS.md) |
| Compare variants or interpret aggregate feedback | `../agents/mab/` | [MAB](../agents/mab/CONTEXT.md) |
| Ingest, classify, index or synthesize documents | `../agents/aidoc/` | [AIDoc](../agents/aidoc/CONTEXT.md) |
| Route an explicit personal wellbeing request | `../agents/wellness/` | [Wellness](../agents/wellness/CONTEXT.md). Keep personal records in a separately scoped private workflow. |

If no row fits, or two fit equally, ask the owner before assigning anyone.

Follow [the story workflow](CONTEXT.md) for Cloud → Workbench → Guild. When work crosses roles, use the [handoff contract](../handoff.md) to name the input revision, assignment, return and next decision. Human approval applies to the reviewed revision. Public examples use fictional stories.
