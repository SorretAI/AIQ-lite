# MyTake · Status

## Now

| Stage | Step | Whose turn | Next action |
|---|---|---|---|
| 02_contract | none, nothing is building | Claude Code, started by Luisfe | Settle the open questions about the search, media and browser tools (rows 100 to 107 in [decisions](decisions.md#the-remix-flow)) with Luisfe. Then revise the [contract](02_contract/mytake-contract.md), the [spec](01_init/mytake-tool-spec.md) and the [plan](03_resolve/mytake-plan.md) for your approval, together with [step 01](04_execute/receipts/step-01.md) |

Luisfe's "Only the idea" (no original footage) is in as [row 99](decisions.md#the-remix-flow). Two readings still to confirm: "My style" and the promo button's page.

When the revised contract is ready, one answer may cover all four: `approve`, `revise` or `hold`. Each is recorded as its own line under Decisions. Merging the tidy-up pull request only keeps the files.

## Stages

| Stage | State |
|---|---|
| 01_init | scope approved earlier; [blueprint](01_init/mytake-blueprint.md) and [spec](01_init/mytake-tool-spec.md) rewritten around the remix flow, to be revised with the contract |
| 02_contract | sent back twice; the [contract](02_contract/mytake-contract.md) does not cover rows 100 to 107 yet |
| 03_resolve | waiting for the contract: [plan](03_resolve/mytake-plan.md) and [prompt](03_resolve/opencode-prompt.md) |
| 04_execute | paused after step 01; code written before the contract was approved |
| 05_test, 06_run, 07_debug | not started |

## Decisions

Your approvals. Product choices are in [decisions.md](decisions.md). An agent adds a line only after Luisfe answers. No line means no approval. A line starts with `02_contract`, `03_resolve` or `04_execute, step 01` and so on.

Merges approve single steps inside 04_execute: yes

`05_test` needs a separate `04_execute, whole candidate` line.

| Date | Stage or step | Exact commit | Decision | Who | Reason, limits and next |
|---|---|---|---|---|---|
| 28 December 2026 | 01_init: scope v7 | `b4bd0f5` | approve | Luisfe | Scope only. Later files not covered |
| 28 December 2026 | Contract, plan and sheets in the earlier private place | `8d5fa0a` there | approve (merge) | Luisfe | The earlier place only. The moved version needs a new answer |
| 28 December 2026 | Step 00, in the earlier private place | `2e154b4` there | approve (merge) | Luisfe | That step only |
| 28 December 2026 | Move MyTake back into AIQ-Lite | none, given in chat | approve | Luisfe | The move and public milestone 1 only |
| 29 December 2026 | 02_contract | `f8b7aaa` | revise | Luisfe | Simplified too far; describe the remix flow and use the Builder blueprint structure |
| 29 December 2026 | 02_contract | `bd3e0ad` | revise | Luisfe | Add the search for other angles, the truth check, more picture and video services, and the existing tools, step by step |

## Steps

`built` means the code exists, not that it is approved.

| Step | Status | Branch, date, model | Notes |
|---|---|---|---|
| [00](04_execute/steps/00-workspace.md) | built | 28 Dec, DeepSeek | Approved in the earlier place. [Receipt](04_execute/receipts/step-00.md) |
| [01](04_execute/steps/01-sign-in.md) | built | 28 Dec, DeepSeek | Needs your approval after the contract. [Receipt](04_execute/receipts/step-01.md), [review](04_execute/receipts/step-01-review.md), [bugs](07_debug/bugs.md) B002 to B007 |
| 02 | todo | | Share in and small fixes. Fixes B002 to B007 first. Sheet not written yet |
| 03 | todo | | Read the article. Sheet not written yet |
| 04 | todo | | Your angle and the draft. Sheet not written yet |
| 05 | todo | | New picture. Sheet not written yet |
| 06 | todo | | Landing page online with promo and counts screen. Sheet not written yet |
| 07 | todo | | Share out. Sheet not written yet |
| 08 | todo | | Home helper. Milestone 2. Sheet not written yet |
| 09 | todo | | Fetch and transcript. Milestone 2. Sheet not written yet |
| 10 | todo | | Script and scenes. Milestone 2. Sheet not written yet |
| 11 | todo | | New video, page and share. Milestone 2. Sheet not written yet |

## Code check, 29 December

| Code | What happens under the rewritten contract |
|---|---|
| Step 00 | All files stay |
| Step 01 | All files stay. Step 02 fixes the try count, the made-up address header, control sizes, focus after sign in and out, errors as JSON and the key command. One unused branch goes. The caller address is checked after going online |

- Checked by Claude: the code of steps 00 and 01. This is not an approval.
- Not done: no phone check, nothing online, no AI, image or download call.

## Try it

In the [app folder](04_execute/mytake/AGENTS.md): `npm ci`, `npm run migrate`, `npm run owner-key -- --local`, `npm run dev`. Open `http://localhost:8787`, sign in, reload, sign out.
