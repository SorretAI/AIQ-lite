# MyTake · Status

## Now

| Stage | Step | Whose turn | Next action |
|---|---|---|---|
| 02_contract | none, nothing is building | You (Luisfe) | Waiting for Luisfe's answer on [02_contract](02_contract/mytake-contract.md), with the [01_init spec](01_init/mytake-tool-spec.md), the [03_resolve plan](03_resolve/mytake-plan.md) and [step 01](04_execute/receipts/step-01.md) |

One answer may cover all four: `approve`, `revise` or `hold`. Each is recorded as its own line under Decisions. Merging the tidy-up pull request only keeps the files.

## Stages

| Stage | State |
|---|---|
| 01_init | scope approved; [blueprint](01_init/mytake-blueprint.md) and [spec](01_init/mytake-tool-spec.md) rewritten from it, waiting with the contract |
| 02_contract | waiting for you: [contract](02_contract/mytake-contract.md) |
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

## Steps

`built` means the code exists, not that it is approved.

| Step | Status | Branch, date, model | Notes |
|---|---|---|---|
| [00](04_execute/steps/00-workspace.md) | built | 28 Dec, DeepSeek | Approved in the earlier place. [Receipt](04_execute/receipts/step-00.md) |
| [01](04_execute/steps/01-sign-in.md) | built | 28 Dec, DeepSeek | Needs your approval after the contract. [Receipt](04_execute/receipts/step-01.md), [review](04_execute/receipts/step-01-review.md), [bugs](07_debug/bugs.md) B002 to B007 |
| [02](04_execute/steps/02-capture.md) | todo | | Fixes B002 to B007 first |
| [03](04_execute/steps/03-take.md) | todo | | |
| [04](04_execute/steps/04-phone.md) | todo | | |
| [05](04_execute/steps/05-pictures.md) | todo | | |
| [06](04_execute/steps/06-workstation-looks.md) | todo | | Publishes paid-level screens |
| [07](04_execute/steps/07-motion.md) | todo | | |
| [08](04_execute/steps/08-page-editor.md) | todo | | |
| [09](04_execute/steps/09-platforms.md) | todo | | |
| [10](04_execute/steps/10-online.md) | todo | | Milestone 2, needs `approve` |
| [11](04_execute/steps/11-postiz.md) | todo | | Milestone 2, needs `approve` |

## Code check, 29 December

| Code | Against the contract | What happens |
|---|---|---|
| Step 00 | matches | All files stay |
| Step 01 | matches, apart from small changes | All files stay. [Step 02](04_execute/steps/02-capture.md) fixes the try count, the made-up address header, control sizes, focus after sign in and out, errors as JSON and the key command. Nothing goes except one unused branch |

- Checked by Claude: the contract, the step sheets and the code of steps 00 and 01. This is not an approval.
- Contract: each guardrail now names a test, a check by eye or Claude's review.
- Sheets 02, 04, 05, 07, 08 and 09 gained tests for promises that had none.
- Now declared: the DNS lookup, “Install” may only add a shortcut, and two sign-in gaps until step 02.
- Not done: no phone check. Guardrail 17 gets its test in milestone 3.

## Try it

In the [app folder](04_execute/mytake/AGENTS.md): `npm ci`, `npm run migrate`, `npm run owner-key -- --local`, `npm run dev`. Open `http://localhost:8787`, sign in, reload, sign out.
