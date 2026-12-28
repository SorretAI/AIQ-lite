# MyTake · Status

This is the only status page. The [decision record](02_contract/02_decisions/decision-log.md) says what was decided about the product.

## Now

| Stage | Step | Whose turn | Next action |
|---|---|---|---|
| 04_execute, milestone 1 | Waiting for you. Nothing is building. | You (Luisfe) | 1. Check step 01 and merge the move pull request. 2. Reply `approve`, `revise` or `hold` for `02_contract` and `03_resolve`. Step 02 starts after both. |

**`02_contract` and `03_resolve` need your yes on the moved contract and plan.** You approved them in their earlier place. Since then they moved here, and dropped decisions were put back. Until you answer `approve`, OpenCode does not start step 02.

## Decisions

An agent adds a line only after Luisfe answers. No line means no approval. Each answer is `approve`, `revise` or `hold`. A line for a Builder stage starts with its folder name, for example `02_contract`.

Merges approve single steps inside 04_execute: yes

`05_test` needs a separate `04_execute, whole candidate` line that only Luisfe's own answer gives. There is no such line yet.

| Date | Stage or step | Exact commit | Decision | Who | Reason, limits and next |
|---|---|---|---|---|---|
| 28 December 2026 | 01_init: scope v7 | `b4bd0f5` | approve | Luisfe | Scope only. No building, hosting or spending. The tool spec file was written later and is not covered |
| 28 December 2026 | Contract, plan and sheets in the earlier private place | `8d5fa0a` there | approve (merge) | Luisfe | The earlier place only. The moved version needs a new answer |
| 28 December 2026 | Step 00, in the earlier private place | `2e154b4` there | approve (merge) | Luisfe | That step only |
| 28 December 2026 | Move MyTake back into AIQ-Lite | none, given in chat | approve | Luisfe | The move and building milestone 1 in public. No Builder stage moves with it |

## Stages

| Stage | Status | What it is here |
|---|---|---|
| 01_init | approved (scope v7) | [Scope v7](01_init/mytake-scope-v7.md). The moved [tool spec](01_init/mytake-tool-spec.md) file is pending |
| 02_contract | needs your yes | [Contract](02_contract/mytake-contract.md) |
| 03_resolve | needs your yes | [Plan](03_resolve/mytake-plan.md), with the step order, and the [OpenCode prompt](03_resolve/opencode-prompt.md) |
| 04_execute | steps 00 and 01 built in the earlier place | [Step sheets](04_execute/steps/CONTEXT.md), one step at a time, below |
| 05_test | not started | A separate reviewer tests the whole milestone |
| 06_run | not started | You use it for real |
| 07_debug | not started | Fix, retest, return to Master |

A merge never moves a tool to the next Builder stage. Luisfe's merge approves one small step inside 04_execute.

**After 07_debug** and a written `approve`, the code moves from `04_execute/mytake/` to `aiq/master/02_workbench/tools/mytake/`, leaving a pointer. There is one copy only, and Guild uses it from there.

## Steps of stage 04

Status is `todo`, `built` or `skipped` (only you, only steps 06 and 11). On `master`, `built` means you approved the step by merging it.

| Step | Status | Branch | Date | Model | Notes |
|---|---|---|---|---|---|
| [00 Workspace](04_execute/steps/00-workspace.md) | built | earlier place | 2026-12-28 | DeepSeek V4.1 Flash 1214 | Approved. [Receipt](04_execute/receipts/step-00.md) |
| [01 Sign-in](04_execute/steps/01-sign-in.md) | built | earlier place | 2026-12-28 | DeepSeek V4.1 Flash 1214 | built; merging the move pull request approves it. [Receipt](04_execute/receipts/step-01.md), [review](04_execute/receipts/step-01-review.md), two [bugs](07_debug/bugs.md). Your computer checks are still to run |
| [02 Capture](04_execute/steps/02-capture.md) | todo | | | | Fixes B002 and B003 first |
| [03 Take](04_execute/steps/03-take.md) | todo | | | | |
| [04 Phone](04_execute/steps/04-phone.md) | todo | | | | |
| [05 Pictures](04_execute/steps/05-pictures.md) | todo | | | | |
| [06 Workstation looks](04_execute/steps/06-workstation-looks.md) | todo | | | | Adds screens for paid levels to public code |
| [07 Motion](04_execute/steps/07-motion.md) | todo | | | | |
| [08 Page and editor](04_execute/steps/08-page-editor.md) | todo | | | | Adds screens for paid levels to public code |
| [09 Seven platforms](04_execute/steps/09-platforms.md) | todo | | | | Adds screens for paid levels to public code |
| [10 Online](04_execute/steps/10-online.md) | todo | | | | Milestone 2, not started. Needs its own `approve` |
| [11 Postiz](04_execute/steps/11-postiz.md) | todo | | | | Milestone 2, not started. Needs its own `approve` |

## Milestones

| Milestone | Steps | State |
|---|---|---|
| 1 · The app on your phone | 00 to 09 | waiting for you |
| 2 · Online and Postiz | [10](04_execute/steps/10-online.md) and [11](04_execute/steps/11-postiz.md) | not started, needs its own `approve` |
| 3 · Customers and payment | 12 to 15, private sheets | not started, needs its own `approve` |

## Check step 01 on your computer

From the [app folder](04_execute/mytake/AGENTS.md): `npm ci`, `npm run migrate`, `npm run owner-key -- --local`, `npm run dev`, then sign in, reload and sign out.
