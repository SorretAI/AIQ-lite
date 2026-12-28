# AIQ-Lite · Builder entry

AIQ-Lite is the public, Android-first AIQ workspace. **MyTake** introduces people to AIQ-Lite through a story they want to share. Start with one row.

| Task | Open |
|---|---|
| See where MyTake stands and whose turn it is | [MyTake status](agents/builder/outputs/orchestration/takemix/STATUS.md) |
| Find the next decision or resume work | [MyTake dossier](agents/builder/outputs/orchestration/takemix/CONTEXT.md) and [decision record](agents/builder/outputs/orchestration/takemix/02_contract/02_decisions/decision-log.md) |
| Build or run MyTake | [Step sheets](agents/builder/outputs/orchestration/takemix/04_execute/steps/CONTEXT.md), [OpenCode prompt](agents/builder/outputs/orchestration/takemix/03_resolve/opencode-prompt.md) and [app](agents/builder/outputs/orchestration/takemix/04_execute/mytake/AGENTS.md) |
| Read the approved scope | [Scope v7](agents/builder/outputs/orchestration/takemix/01_init/mytake-scope-v7.md), approved 28 December 2026, build order changed since |
| Read the earlier design (replaced) | [Blueprint v6](agents/builder/outputs/orchestration/takemix/01_init/mytake-blueprint-v6.md) and [spec v6](agents/builder/outputs/orchestration/takemix/01_init/mytake-tool-spec-v6.md) |
| Read the earlier v6 build plan (replaced) | [Scope check](agents/builder/outputs/orchestration/takemix/02_contract/mytake-scope-check.md), [contract v6](agents/builder/outputs/orchestration/takemix/02_contract/mytake-contract-v6.md) and [review queue](agents/builder/outputs/orchestration/takemix/01_init/01_pipeline/README.md) |
| Work as Builder | [Active Builder](agents/builder/AGENTS.md) and [Agent Builder skill](.agents/skills/agent-builder/SKILL.md) |
| Follow a story across roles | [Master](aiq/master/CONTEXT.md) and [specialists](aiq/agents/CONTEXT.md) |
| Plan a reel, refine motion or remember style choices | [MyTake OpenReel skill](.agents/skills/mytake-openreel/SKILL.md) |
| Change the structure | [Workspace conventions](CONTEXT.md) |
| Verify entry documents and the app | [GitHub Actions workflow](.github/workflows/ci.yml) |

Read the selected folder's `CONTEXT.md` and named inputs only. Master coordinates. One writer returns evidence for one assignment. The human can approve, revise or hold. A draft, file, passing check or silence never advances a gate.

Keep only fictional examples and sanitized evidence here. Never inspect, hash, copy, print or infer secrets, credentials, `.env*`, `env.*`, `*.secret` or `*.key`. Keep private operations outside the release. Require separate authority for hardware, recording, external requests, publishing, spending or promotion.

Use Jujutsu over the existing Git checkout where colocated. Inspect with `jj --ignore-working-copy status` and `git --no-optional-locks status --short` before snapshotting. Check scope and exclusions first. Respect existing work and the host's instruction and delegation rules.
