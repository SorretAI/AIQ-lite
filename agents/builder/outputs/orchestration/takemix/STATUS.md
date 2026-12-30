# MyTake · Status

## Now

| Stage | Step | Whose turn | Next action |
|---|---|---|---|
| 04_execute | R1c, your decision | Owner | Try the [corrected candidate](04_execute/receipts/step-r1c.md) at `b23ebc19` on the phone. Then answer `approve`, `revise` or `hold`. Merging pull request 16 approves this step only |
| 04_execute | Full `setup`, your decision | Owner | The icon and the daily clean-up still need your own yes |

## Stages

| Stage | State |
|---|---|
| 01_init | approved; [blueprint](01_init/mytake-blueprint.md) and [spec](01_init/mytake-tool-spec.md) |
| 02_contract | approved; the [contract](02_contract/mytake-contract.md) covers rows 86 to 119. [Change 01](02_contract/mytake-contract-change-01.md), reels first, and [change 02](02_contract/mytake-contract-change-02.md), "Use this" starts R1, and [change 03](02_contract/mytake-contract-change-03.md), any link in, are approved and win where they differ. [Change 04](02_contract/mytake-contract-change-04.md), the rest, is a later draft |
| 03_resolve | approved; [plan](03_resolve/mytake-plan.md) and [prompt](03_resolve/opencode-prompt.md). New order: R1 to R5 first |
| 04_execute | working; steps 00, 01 and 02 approved. R1 and R1b built and approved. The [R1c corrections](04_execute/receipts/step-r1c.md) passed offline checks and await phone trials and a decision |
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
| 29 December 2026 | 01_init: blueprint and spec | `29c7cf18` | approve | Luisfe | "Approve all" |
| 29 December 2026 | 02_contract | `29c7cf18` | approve | Luisfe | "Approve all", asked with the architect's limit on AI media of real people named. Steps 13 to 15 need their own approval |
| 29 December 2026 | 03_resolve: plan and OpenCode prompt | `29c7cf18` | approve | Luisfe | "Approve all". Next: sheet and build of step 02. Nothing is pushed without a further yes |
| 29 December 2026 | 04_execute, step 01 | `29c7cf18` | approve | Luisfe | "Approve all". Bugs B002 to B007 are fixed first in step 02 |
| 29 December 2026 | 04_execute, step 02 | `9d22160e` | approve (merge) | Luisfe | Merged as `a6833c8b` in pull request 14, and confirmed in chat with "Record it". Tried on a phone linked to the computer by cable: installed, signed in, and a pasted TikTok link worked. This step only. Not tried: sharing straight from an app, and the caller address check online |
| 29 December 2026 | 02_contract, change 01, and the new order in 03_resolve | `681824e4` | approve | Luisfe | "Approve", in chat. Reels first, R1 to R5. Next: the R1 sheet. No download or post yet. Each step, the first download and the first post need their own yes |
| 29 December 2026 | 04_execute, R1 sheet | `c5558d97` | approve | Luisfe | "Approve R1", in chat. Covers the build with fake downloads only. `setup`, the first real download and the built step each need their own yes |
| 29 December 2026 | 04_execute, R1 finished step | `7346ac53`, with the code at `fa45b4ad` in the private repository | approve | Luisfe | "Approve finished R1", in chat. Tested with fake downloads only. `setup`, the first real download and any push still need their own yes |
| 29 December 2026 | 02_contract, change 02, the R1b build and one real download | none, given in chat; written down at `382e801e` | approve | Luisfe | "Update contract, build the button, test with one real download of your TikTok", in chat. `setup`, the finished step and any push still need their own yes |
| 29 December 2026 | 02_contract, change 03, with the R1c build and its real tries | none, given in chat | approve | Luisfe | "I approve change 03. Go.", in chat. The finished step, any push and the private network each need their own yes |
| 29 December 2026 | 04_execute, R1b finished step | `fddb023f`, with the tool at `a61a4f12` in the private repository | approve | Luisfe | "Approve and save it", in chat. The full `setup` still needs its own yes |
| 29 December 2026 | 04_execute, R1c: earlier tests that change 03 overturns | none, given in chat | approve | Luisfe | "Yes, option a": 8 places in the earlier tests now expect what change 03 says. All other earlier tests stay as they are |
| 29 December 2026 | Push of both repositories | none, given in chat | approve | Luisfe | Push everything to the private AIQ and the public AIQ-Lite. Branches only; merging stays with Luisfe |

### Commit IDs changed on 29 December

The author address on 10 commits was replaced before the first push, as Luisfe asked. Every file in them stayed the same. The decisions above keep the old IDs, and this is not a new approval.

| Old ID | New ID | Used for |
|---|---|---|
| `29c7cf18` | `92e24827` | Approvals of blueprint, contract, plan and step 01 |
| `cf9bba12` | `9d22160e` | Review of step 02 |

Before the first push of the private repository's MyTake branch, the author address was replaced there too, because GitHub refuses a private one. Every file stayed the same.

| Old ID | New ID | Used for |
|---|---|---|
| `fa45b4ad` | `4f7fbdd6` | Approval of R1 |
| `a61a4f12` | `f2578c1b` | Approval of R1b |

## Steps

`built` means the code exists, not that it is approved.

| Step | Status | Branch, date, model | Notes |
|---|---|---|---|
| [00](04_execute/steps/00-workspace.md) | built | 28 Dec, DeepSeek | Approved in the earlier place. [Receipt](04_execute/receipts/step-00.md) |
| [01](04_execute/steps/01-sign-in.md) | built | 28 Dec, DeepSeek | Approved 29 December. [Receipt](04_execute/receipts/step-01.md), [review](04_execute/receipts/step-01-review.md), [bugs](07_debug/bugs.md) B002 to B007 |
| [02](04_execute/steps/02-share-in.md) | built | 29 Dec, DeepSeek V4.1 Flash | Share in and small fixes, B002 to B007 fixed. [Receipt](04_execute/receipts/step-02.md). [Review](04_execute/receipts/step-02-review.md) passed. Approved 29 December. Tried on a phone by cable, not online. [Bugs](07_debug/bugs.md) B008 to B010, minor |
| [R1](04_execute/steps/r1-take-in.md) | built | 29 Dec, Claude Sonnet 5.6 | Take in: link to transcript. Sheet approved 29 December. [Receipt](04_execute/receipts/step-r1.md) with the review. Approved 29 December, no real download yet. The code is in a private repository, commit `fa45b4ad` there |
| [R1b](04_execute/steps/r1b-use-this.md) | built | 29 Dec, Claude Sonnet 5.6 | "Use this" starts R1. [Receipt](04_execute/receipts/step-r1b.md) with the review. One real TikTok worked. Approved 29 December |
| [R1c](04_execute/steps/r1c-any-link.md) | built | 29 Dec, Claude Sonnet 5.6 and Codex | MyTake takes links to news, blogs, reels, videos and posts. [Receipt](04_execute/receipts/step-r1c.md) with the reviews. The tool passed 270 tests with fakes. The earlier app passed 37 and 83 tests on GitHub. The corrected app at `b23ebc19` passed 39 worker tests, 92 script tests and independent review. Phone trials and approval for this revision are pending |
| R2 | todo | | Your take. Sheet not written yet |
| R3 | todo | | New video. Sheet not written yet |
| R4 | todo | | TikTok, through Postiz. Sheet not written yet |
| R5 | todo | | Instagram, Facebook and X. Sheet not written yet |
| 03 | todo | | Continues after the reels. Helper and search. Sheet not written yet |
| 04 | todo | | Read, other angles, truth check. Sheet not written yet |
| 05 | todo | | Your angle and the draft. Sheet not written yet |
| 06 | todo | | New picture. Sheet not written yet |
| 07 | todo | | Landing page online with promo and counts screen. Sheet not written yet |
| 08 | todo | | Share out. Sheet not written yet |
| 09 to 11 | replaced | | By R1 to R5, change 01 |
| 12 | waits | | Picture to video. Milestone 2. Sheet not written yet |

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
