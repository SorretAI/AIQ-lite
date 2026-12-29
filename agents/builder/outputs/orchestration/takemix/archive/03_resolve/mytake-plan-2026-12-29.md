---
type: plan
tool: mytake
decision: pending
---
# MyTake · Plan

How the [contract](../02_contract/mytake-contract-2026-12-29.md) gets built. It needs your `approve` on the [status page](../../STATUS.md), after the contract.

## Order and dependencies

Steps 00 and 01 are written but not approved. The next new work is [step 02](../04_execute/steps/02-capture.md), which first makes small fixes to step 01.

| Step | What you can do after it | You are needed for | After |
|---|---|---|---|
| [00 Workspace](../../04_execute/steps/00-workspace.md) | Run tests, see a health page | Node 24 or 26 | |
| [01 Sign-in](../../04_execute/steps/01-sign-in.md) | Sign in as owner | Running the key command | 00 |
| [02 Capture](../04_execute/steps/02-capture.md) | Paste a link, see title and picture | A real link | 01 |
| [03 Take](../04_execute/steps/03-take.md) | Write, save and copy a message | Check by hand | 02 |
| [04 Phone](../04_execute/steps/04-phone.md) | Use it on the phone, share into it | Private network set-up | 03 |
| [05 Pictures](../04_execute/steps/05-pictures.md) | Make post, carousel and still | Phone check | 04 |
| [06 Workstation looks](../04_execute/steps/06-workstation-looks.md) | Use rendered looks (may be skipped) | Blender, maybe Lobster | 05 |
| [07 Motion](../04_execute/steps/07-motion.md) | Make a loop and a reel | Phone check | 05 |
| [08 Page and editor](../04_execute/steps/08-page-editor.md) | Publish a page on your computer, take it down | Check by hand | 07 |
| [09 Seven platforms](../04_execute/steps/09-platforms.md) | Fit and share for each platform | Checking limits | 08 |
| [10 Online](../04_execute/steps/10-online.md) | Use it from anywhere | Milestone 2 decision, hosting account, domain | 09 |
| [11 Postiz](../04_execute/steps/11-postiz.md) | Send drafts to Postiz (may be skipped) | Milestone 2 decision, Postiz install or plan | 10 |
| 12 Second installation | Set up a customer's copy | Terms | 10 |
| 13 Levels and payment test | Try levels with no real money | Test account | 12 |
| 14 Alpha | Use it daily and fix what breaks | Real use | 13 |
| 15 Live payments | Turn real payments on and off | A written yes | 14 |

Milestone 1 is steps 00 to 09, 2 is 10 and 11, 3 is 12 to 15. Sheets 12 to 15 are private. MyTake is usable on your phone after step 05.

## Folder map and where code goes

All paths are under `agents/builder/outputs/orchestration/takemix/`.

| Path | Holds |
|---|---|
| `04_execute/mytake/` | **All code while building.** `src/` server, `public/` screens, `public/plus/` paid and owner screens, `config/`, `migrations/`, `test/`, `scripts/`, `workstation/` |
| `04_execute/steps/` | One sheet per step, and the [build reference](../04_execute/steps/reference-2026-12-29.md) |
| `04_execute/receipts/` | What each step did and showed |
| `05_test/`, `06_run/`, `07_debug/` | Test report, live report, bugs |

**After 07_debug** and your written `approve`, the code moves to `aiq/master/02_workbench/tools/mytake/` at the repository root. A short pointer stays behind. There is one copy only, and Guild uses it from there.

## Who does what

| Work | Who |
|---|---|
| Write one step, on its own branch, with the [prompt](../../03_resolve/opencode-prompt.md) | OpenCode, one writer per step |
| Review it | Claude, never the writer |
| Approve, type secrets, spend, host, go live, promote | Luisfe |

## Tests

Tests are written before code, with fake outside services and fictional data. Each sheet names its test IDs, including refusals. Each step runs `npm test` and `npm run check`, and a GitHub check repeats them when the app changes. Phone, online and payment checks are separate and recorded as such. After the milestone, a separate reviewer tests the whole app in 05_test.

## Risks

| Risk | Handling |
|---|---|
| Something private is published | No prices beyond $1, sales text, customer details or local paths. Review before every merge |
| A fetched address reaches a private network | Checks on every redirect. The guard cannot see the final address |
| A secret is printed or committed | You type secrets; ignore rules; review |
| A free plan limit or payment card is required | Stop and report before spending |
| Phone cannot install, share or make video | Fallbacks in steps 04, 05 and 07 |
| An agent skips a rule | Independent review and your merge |
| Code exists before approval (steps 00 and 01) | Step 01 gets its own answer after the contract. A `revise` becomes a fix before step 02 |
| Paid-level screens in public code cannot be taken back | Decide before step 06 |

## Rollback

Before a merge: leave the branch unmerged. After a merge: revert the commits named in the receipt. Online: roll back the deploy and restore the database as in `RUNBOOK.md` (step 10). Media files are not in the database backup.

## Later

Approved earlier, not in any step. Choose which to add after milestone 1.

| Item | Note |
|---|---|
| Finished example first | A fictional finished take before anything else, optional tutorial |
| Install offer after value | Offer installation after the first useful result |
| Angles | Starting angles, with typing your own as the way past |
| Two drafts | Two editable suggestions from one thought, keeping the earlier draft |
| Style memory | Ask before remembering a choice, offer it on the next reel |
| Caption file for reels | A caption file beside the video |
| Friend remix | A friend's version keeps the language |
| OpenReel | Editing on a workstation |
| Scene package | The earlier [scene package](../02_contract/mytake-scene-package-v6.md) |
| Campaign | Resumes after the share loop works |
| First experiment | To be redefined around page visits and new takes |
| Post results | A helper (MoA) and automatic comparison (MAB) |
| Add-on market | Own design |
| Story flow files | Master's `review.json`, `media.md` and `page.md` |
