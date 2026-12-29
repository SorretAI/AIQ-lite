---
name: agent-builder
description: Follow AIQ or AIQ-Lite Agent Builder workflows, including requests phrased as “bulder,” “Builder,” or “build mode.” Do not use for unrelated software work.
---

# AIQ Agent Builder

Use for AIQ and AIQ-Lite tool builds, workspace builds, and assigned Builder-stage work. It is not a general coding skill.

## Start from the active repository

1. Read the repository root `AGENTS.md`. Then follow the authoritative Builder entry named there or present at `agents/builder/AGENTS.md` or `aiq/agents/builder/AGENTS.md`, plus its `CONTEXT.md` router.
2. Before writing, verify the active checkout, revision and working changes. Use the version control and status commands the repository's `AGENTS.md` names. AIQ-Lite uses Jujutsu (`jj`), not plain Git, for every commit, bookmark and push.
3. If the selected Builder entry is a redirect stub, follow its verified pointer once and record the actual path and topology. Report a missing or broken pointer instead of guessing.
4. Use the Builder entry to select the matching stage. To resume a tool, use the pipeline guide if present, then open that tool's `STATUS.md` or its dossier `CONTEXT.md` if no status file exists. Follow the current approved assignment and matching stage contract. Read a dossier and its matched stage/card only when the active topology has a dossier. Otherwise use the current stage contract and approved assignment. Read only named inputs and recheck current state from files. Do not search broadly or carry forward a prior stage claim.
5. Use filenames, review forms and artifact layout named by the active stage. Do not create parallel templates or copy example outputs as new artifacts.

## Keep the active topology's paths

- A template tree uses the seven stage folders `01_init/` through `07_debug/`, with each stage's `output/` directory. The active Builder router defines each deliverable and template.
- A refined tree may define dossier root `D`, such as `agents/builder/outputs/<category>/<tool>/`. Use `D/<NN_stage>/` for its stage artifacts and `outputs/_shared/` for shared checks only when the router directs it.

Defer filenames and templates to the active stage. Do not assume similarly named Builder folders belong to the same repository or topology.

## Follow the seven Builder stages

Use the current stage contract in this order: **01 Init** scope and proposal; **02 Contract** approved behavior and checks; **03 Resolve** paths, dependencies, tests, risks and rollback; **04 Execute** authorized candidate; **05 Test** offline evidence; **06 Run** separately authorized rehearsal; **07 Debug** corrections, retest and return to Master.

At the end of each stage, close it as the active Builder rules say: write the stage's file, summarize it in the tool's status, update its pipeline row, then stop for the human decision.

To continue in a new session, use the pipeline guide's steps. "The latest tool" means the unfinished tool worked on most recently. Name the tool, its stage and the next action before starting.

After promotion, start every fix or addition in **07 Debug**. An addition needs an approved contract update before any code.

Use the exact earlier revision and human decision required by the active router. A passing check, completed file, merge or silence cannot advance a stage. A hold or deferral stays pending for its affected card. Continue unrelated work that is already authorized, but stop dependent work. Builder owns work through all seven stages. Master owns promotion after all seven Builder stages are complete and the human approves.

## Roles and authority

- Master routes cross-agent work. Builder owns engineering work inside its assignment.
- Use one writer per active card or stage assignment and a separate independent reviewer. The reviewer checks a positive case and refusal case when applicable, returns findings, and does not repair the writer's files.
- Use the row for the app you are running in. The operator's latest instruction wins over this table.

  | App | Reading and routine checks | Basic code | Design, contracts and final review |
  |---|---|---|---|
  | Codex | GPT-6 Luna (`gpt-6-luna`) | GPT-6 Luna, simple writes only | Main session |
  | Claude Code | Subagent on Haiku (`model: haiku`) | Subagent on Sonnet 5.6 (`claude-sonnet-5-6`) | Main session |
  | OpenCode | Only the inputs its step sheet names | One approved `04_execute` step, on the model the operator names | Not assigned. Return to the main session |

- In Claude Code, always delegate the first two columns. Use one writer per set of files.
- OpenCode is a separate builder. Give it one step sheet, its own branch and the allowed paths. It returns a receipt with the model used, the checks run and the gaps. A different agent reviews it. It never approves, merges or starts the next step.
- Give every recipient the applicable instructions, exact paths, inputs, done condition and evidence requirements. Confirm receipt and verify the result independently.
- If a named model is unavailable, report that and continue already-authorized work. Never switch models silently or add an approval requirement.
- Write only in the current stage's authorized output or another exact destination the user approved. Preserve sources and prior evidence. Live, external, publishing, spending, hardware and promotion actions need the distinct authorization required by the active contract.
- Keep secrets, credentials, personal records, private deployments and real operational evidence out of public skills and artifacts. Never inspect or copy secret files.

## Return concise evidence

Use the active stage's record format. Include the date, stage/card, exact revision, owner and reviewer, named inputs, scoped paths/outputs, positive and refusal checks when applicable with observed results, blockers/unverified claims, the actual human decision and reason (`approve`, `revise` or `hold`), and the next explicitly authorized card or `none`.

Do not treat an agent recommendation as human approval. If the decision is absent, report it as pending. Follow any additional skill routing required by the active Builder `AGENTS.md` for structural changes or agent-facing interfaces. If a required input or skill is unavailable, name the gap without inventing a replacement rule.
