# MyTake · Status

## Now

| Stage | Step | Whose turn | Next action |
|---|---|---|---|
| 02_contract | none, nothing is building | Owner | Read the revised [contract](02_contract/mytake-contract.md) and answer `approve`, `revise` or `hold` |

One answer may cover the [blueprint and spec](01_init/CONTEXT.md), the contract, the [plan](03_resolve/mytake-plan.md) and [step 01](04_execute/receipts/step-01.md). Each is recorded as its own line under Decisions. Luisfe's answers of 29 December are rows 108 to 119 in [decisions](decisions.md#the-remix-flow). One architect's limit differs from Luisfe's words: AI pictures of real people are drawn, not realistic.

## Stages

| Stage | State |
|---|---|
| 01_init | scope approved earlier; [blueprint](01_init/mytake-blueprint.md) and [spec](01_init/mytake-tool-spec.md) revised with the search, the truth check and the tools. Waiting for the owner |
| 02_contract | revised after being sent back twice; the [contract](02_contract/mytake-contract.md) now covers rows 86 to 119. Waiting for the owner |
| 03_resolve | [plan](03_resolve/mytake-plan.md) with steps 02 to 15 and a [prompt](03_resolve/opencode-prompt.md) for OpenCode without a screen. Waiting for the owner, after the contract |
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
| 03 | todo | | Helper and search. Sheet not written yet |
| 04 | todo | | Read, other angles, truth check. Sheet not written yet |
| 05 | todo | | Your angle and the draft. Sheet not written yet |
| 06 | todo | | New picture. Sheet not written yet |
| 07 | todo | | Landing page online with promo and counts screen. Sheet not written yet |
| 08 | todo | | Share out. Sheet not written yet |
| 09 | todo | | Fetch and transcript. Milestone 2. Sheet not written yet |
| 10 | todo | | Script and reusable footage. Milestone 2. Sheet not written yet |
| 11 | todo | | New video, page and share. Milestone 2. Sheet not written yet |
| 12 | todo | | Picture to video. Milestone 2. Sheet not written yet |

Steps 13 to 15 (milestone 3) are only outlined in the [plan](03_resolve/mytake-plan.md#milestone-3-your-own-media-machine-then-grow-and-sell).

## Code check, 29 December

| Code | What happens under the rewritten contract |
|---|---|
| Step 00 | All files stay |
| Step 01 | All files stay. Step 02 fixes the try count, the made-up address header, control sizes, focus after sign in and out, errors as JSON and the key command. One unused branch goes. The caller address is checked after going online |

- Checked by Claude: the code of steps 00 and 01. This is not an approval.
- Not done: no phone check, nothing online, no AI, image or download call.

## Try it

In the [app folder](04_execute/mytake/AGENTS.md): `npm ci`, `npm run migrate`, `npm run owner-key -- --local`, `npm run dev`. Open `http://localhost:8787`, sign in, reload, sign out.
