# AIQ-Lite · Builder entry

AIQ-Lite is the public, Android-first AIQ workspace. **MyTake** introduces people to AIQ-Lite through a story they want to share. Start with one row.

| Task | Open |
|---|---|
| Resume a tool or find its next decision | [Builder pipeline guide](agents/builder/01_pipeline/CONTEXT.md) |
| Scope, build, test or change a tool | [Builder](agents/builder/AGENTS.md) |
| Coordinate a story, choose a specialist or route an unclear task | [Master](aiq/master/AGENTS.md) |
| Read the proposed MyTake architecture | [MyTake blueprint v6](agents/builder/outputs/orchestration/takemix/01_init/mytake-blueprint-v6.md) |
| Review MyTake's current decision or find its contract | [MyTake review desk](agents/builder/outputs/orchestration/takemix/CONTEXT.md) |
| Plan a MyTake reel, refine motion or remember style choices | [MyTake OpenReel skill](.agents/skills/mytake-openreel/SKILL.md) |
| Move work between roles | [Handoff rules](aiq/handoff.md) |
| Record a decision | [Builder approvals](agents/builder/CONTEXT.md#approvals) for a tool, or the [blank review](_templates/review.md) for anything else |
| Change the structure | [Workspace conventions](CONTEXT.md) |
| Verify the public entry documents | [GitHub Actions workflow](.github/workflows/ci.yml) |

Read the selected folder's `CONTEXT.md` and named inputs only. Master coordinates. One writer returns evidence for one assignment. Delegate reading and basic code by the [model table](.agents/skills/agent-builder/SKILL.md#roles-and-authority), and check each result before relying on it. Before any build, load ICM Architect and AXI. Build every tool as a CLI that follows AXI, Kun Chen's Agent eXperience Interface. Any screen calls that CLI. Run shell commands through RTK where it is installed, and load only what the step needs. The human can approve, revise or hold. A draft, file, passing check or silence never advances a gate.

Keep only fictional examples and sanitized evidence here. Never inspect, hash, copy, print or infer secrets, credentials, `.env*`, `env.*`, `*.secret` or `*.key`. Keep private operations outside the release. Require separate authority for hardware, recording, external requests, publishing, spending or promotion.

**Jujutsu (`jj`) is the official version control here.** Use it to commit, make bookmarks (branches), fetch and push. Git is the storage underneath, and GitHub holds pull requests and merges. Do not commit, branch or push with plain `git`. Reading with `git --no-optional-locks` is fine. If `jj` is unavailable, say so before using anything else.

Most `jj` commands save every file that is not ignored. Inspect first with `jj --ignore-working-copy status` and `git --no-optional-locks status --short`, and check scope and exclusions. Commit named paths only, with `jj commit <paths>`. Push only when the owner asks. Respect existing work and the host's instruction and delegation rules.
