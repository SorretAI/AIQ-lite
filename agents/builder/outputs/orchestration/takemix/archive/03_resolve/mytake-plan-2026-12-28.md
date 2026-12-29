---
type: plan
tool: mytake
decision: pending
---
# MyTake · Resolve plan

It follows the [contract](../02_contract/mytake-contract-long-2026-12-28.md). The moved version needs Luisfe's written `approve` on the [status page](../../STATUS.md).

## Order and dependencies

The first open slice is [step 02](../../04_execute/steps/02-capture.md), which fixes two bugs from the step 01 review first. Steps 00 and 01 are built.

| Step | What Luisfe can do after it | Needs Luisfe for | Depends on |
|---|---|---|---|
| [00 Workspace](../../04_execute/steps/00-workspace.md) | Run tests and see a health page | Node 24 or 26 | nothing |
| [01 Sign-in](../../04_execute/steps/01-sign-in.md) | Sign in as owner | Running the key command | 00 |
| [02 Capture](../../04_execute/steps/02-capture.md) | Paste a link and see title and picture | A real link to try | 01 |
| [03 Take](../../04_execute/steps/03-take.md) | Write, save and copy a message | Check by hand | 02 |
| [04 Phone](../../04_execute/steps/04-phone.md) | Use it on the phone and share into it | Private network set-up | 03 |
| [05 Pictures](../../04_execute/steps/05-pictures.md) | Make and share post, carousel and still | Phone check | 04 |
| [06 Workstation looks](../../04_execute/steps/06-workstation-looks.md) | Add rendered looks | Blender, maybe Lobster | 05 |
| [07 Motion](../../04_execute/steps/07-motion.md) | Make a loop and a reel | Phone check | 05 |
| [08 Page and editor](../../04_execute/steps/08-page-editor.md) | Publish a page on the computer and take it down | Check by hand | 07 |
| [09 Seven platforms](../../04_execute/steps/09-platforms.md) | Fit and share for each platform | Checking the limits | 08 |
| [10 Online](../../04_execute/steps/10-online.md) | Use it from anywhere, alone | Milestone 2 decision, hosting account, domain | 09 |
| [11 Postiz](../../04_execute/steps/11-postiz.md) | Send drafts to Postiz | Milestone 2 decision, Postiz install or plan | 10 |
| 12 Second installation | Set up a copy for a customer (private sheet) | Terms | 10 |
| 13 Levels and payment test | Try the levels with no real money (private sheet) | Test account | 12 |
| 14 Alpha | Use the whole app daily and fix what breaks (private sheet) | Real use | 13 |
| 15 Live payments | Turn real payments on and off (private sheet) | A written yes | 14 |

**Milestones.** 1 is steps 00 to 09, 2 is 10 and 11, 3 is 12 to 15. The sheets for 12 to 15 are not in this public repository.

What each dependency is for:

| Dependency | Why | Step |
|---|---|---|
| Node 24 or 26, `wrangler`, `vitest`, `@cloudflare/vitest-plugin`, `typescript` | Run and test. Exact versions in the sheet | 00 |
| Tailscale, on computer and phone | HTTPS to the phone | 04 |
| Blender, ffmpeg, Lobster (trial) | Rendered looks | 06 |
| `mediabunny` 1.66.8 | Video in the browser, the only runtime package | 07 |
| Cloudflare account | Online copy | 10 |
| Postiz (a separate program) | Drafts | 11 |

Versions and outside facts are unverified here until the step runs them.

## Paths

One file owner per change. Step sheets are in `../04_execute/steps/`, app code is in `../04_execute/mytake/`, receipts in `../04_execute/receipts/`, bugs in `../07_debug/bugs.md`. A step changes only what its sheet lists, plus the status page and its receipt.

## Where the code goes after stage 07

After stage 07 Debug and a written `approve` from Luisfe, the code moves from `../04_execute/mytake/` to `aiq/master/02_workbench/tools/mytake/`, at the repository root. A pointer stays in its old place. There is only one copy. Guild uses it from there.

## Rights

[References and licensing](../02_contract/mytake-contract-long-2026-12-28.md#references-and-licensing) is the rule. Each package goes in the app's `THIRD-PARTY.md`. The publisher's picture is never altered or stored. A person confirms they may use their own picture.

## Owners

| Work | Owner |
|---|---|
| Write one step | OpenCode, one writer per step |
| Review it | Claude, never the writer of that step |
| Approve, run secrets, spending, hosting and live steps | Luisfe |
| Promote after the return | Luisfe, as Master |

## Tests

Tests are written before code, with fake outside services. Each sheet names its test IDs, including refusals. A GitHub check runs `npm ci`, `npm test` and `npm run check` when the app changes. Real phone, online and payment checks are separate and recorded as such.

## Risks

| Risk | Handling |
|---|---|
| Something private is published | No prices beyond $1, sales text, customer details or local paths in any file. Review before every merge |
| A fetched address reaches a private network | Checks on every redirect. The guard cannot see the final address (step 02) |
| A secret is printed or committed | Luisfe types secrets, ignore rules, review |
| A free plan limit or a payment card is required | Stop and report before spending |
| The phone cannot install, share or make video | Fallbacks in steps 04, 05 and 07 |
| An agent skips a rule | Independent review and Luisfe's merge |

## Approved earlier, not in the build yet

None of these is in a step sheet. Luisfe chooses which to pull in after milestone 1.

| Item | Note |
|---|---|
| Finished example first | A finished fictional take before anything else, with an optional tutorial |
| Install offer after value | Start in the browser, offer installation after the first useful result |
| Angles | Starting angles, with typing your own take as the way past them |
| Two drafts | Two editable suggestions from one short thought, keeping the earlier draft after a change |
| Style memory | Ask before remembering a choice, then offer it on the next matching reel |
| Caption file for reels | A caption file beside the video |
| Friend remix | A friend's version keeps the language |
| OpenReel | Editing on a workstation |
| Scene package | The revision 6 [scene package](../02_contract/mytake-scene-package-v6.md), for later |
| Campaign | Resumes after the share loop works |
| First experiment | To be redefined around page visits and new takes started |
| MoA, MAB | A helper for post results, and automatic comparison of versions |
| Add-on market | After the first release, with its own design |
| Story flow files | Master's `review.json`, `media.md` and `page.md` |

**Open question.** Should the build use extra media tools kept outside this repository? The current contract does not.

## Rollback

Before a merge: leave the branch unmerged. After a merge: revert the commits named in the receipt. Online: roll back the deploy and restore the database as in `RUNBOOK.md` (step 10). Media files are not in the database backup.
