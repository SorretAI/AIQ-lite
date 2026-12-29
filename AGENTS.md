# AIQ-Lite · Builder entry

AIQ-Lite is the public, Android-first AIQ workspace. **MyTake** introduces people to AIQ-Lite through a story they want to share. Start with one row.

| Task | Open |
|---|---|
| Find the next decision or resume work | [Pipeline guide](agents/builder/01_pipeline/CONTEXT.md), then that tool's status |
| See where MyTake stands and whose turn it is | [MyTake status](agents/builder/outputs/orchestration/takemix/STATUS.md) |
| Read what MyTake is and its rules | [Blueprint](agents/builder/outputs/orchestration/takemix/01_init/mytake-blueprint.md), [tool spec](agents/builder/outputs/orchestration/takemix/01_init/mytake-tool-spec.md), [contract](agents/builder/outputs/orchestration/takemix/02_contract/mytake-contract.md) and [plan](agents/builder/outputs/orchestration/takemix/03_resolve/mytake-plan.md) |
| Build or run MyTake | [Step sheets](agents/builder/outputs/orchestration/takemix/04_execute/steps/CONTEXT.md), [OpenCode prompt](agents/builder/outputs/orchestration/takemix/03_resolve/opencode-prompt.md) and [app](agents/builder/outputs/orchestration/takemix/04_execute/mytake/AGENTS.md) |
| Read older, replaced material | [Archive](agents/builder/outputs/orchestration/takemix/archive/CONTEXT.md). Nobody builds from it |
| Work as Builder | [Active Builder](agents/builder/AGENTS.md) and [Agent Builder skill](.agents/skills/agent-builder/SKILL.md) |
| Follow a story across roles | [Master](aiq/master/CONTEXT.md) and [specialists](aiq/agents/CONTEXT.md) |
| Plan a reel, refine motion or remember style choices | [MyTake OpenReel skill](.agents/skills/mytake-openreel/SKILL.md) |
| Change the structure | [Workspace conventions](CONTEXT.md) |
| Verify entry documents and the app | [GitHub Actions workflow](.github/workflows/ci.yml) |

Read the selected folder's `CONTEXT.md` and named inputs only. Master coordinates. One writer returns evidence for one assignment. The human can approve, revise or hold. A draft, file, passing check or silence never advances a gate.

Keep only fictional examples and sanitized evidence here. Never inspect, hash, copy, print or infer secrets, credentials, `.env*`, `env.*`, `*.secret` or `*.key`. Keep private operations outside the release. Require separate authority for hardware, recording, external requests, publishing, spending or promotion.

**Jujutsu (`jj`) is the official version control here.** Use it to commit, make bookmarks (branches), fetch and push. Git is the storage underneath, and GitHub holds pull requests and merges. Do not commit, branch or push with plain `git`. Reading with `git --no-optional-locks` is fine. If `jj` is unavailable, say so before using anything else.

Most `jj` commands save every file that is not ignored. Inspect first with `jj --ignore-working-copy status` and `git --no-optional-locks status --short`, and check scope and exclusions. Commit named paths only, with `jj commit <paths>`. Push only when the owner asks. Respect existing work and the host's instruction and delegation rules.
