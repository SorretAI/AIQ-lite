---
type: plan
tool: mytake
decision: pending
---
# MyTake · Plan

How the [contract](../02_contract/mytake-contract.md) gets built. It needs your `approve` on the [status page](../STATUS.md), after the contract.

## Order and dependencies

Steps 00 (project and health page) and 01 (your sign-in) are built and kept: [00](../04_execute/steps/00-workspace.md), [01](../04_execute/steps/01-sign-in.md). Step 01 is not approved yet. Each step needs the one before it. New sheets are written one at a time after the contract is approved.

### Milestone 1: article to live page

| Step | Goal | What you see | Reused parts |
|---|---|---|---|
| 02 Share in and small fixes | Fix B002 to B007, then install the app and record what the phone sends | MyTake in your share list; the raw title, text and link from the news feed, Chrome, TikTok and Instagram | Old sheets [02](../archive/04_execute/steps/02-capture.md) (the fixes) and [04](../archive/04_execute/steps/04-phone.md) (install, share, help) |
| 03 Read the article | Safe reading, gist source text, paste fallback | Title, site, publisher's picture for reference; paste box on a blocked page | Old sheet [02](../archive/04_execute/steps/02-capture.md): address checks and page reading |
| 04 Your angle and the draft | Gist, your take, "My style", one writing interface | Four angle boxes, your saved style and an editable draft from the Cloudflare model or a copied prompt | Old sheet [03](../archive/04_execute/steps/03-take.md): drafts, save, approval |
| 05 New picture | One image interface, daily cap | A new picture you can redo or replace, or "Copy picture prompt" and bring the result back | Request form of your image tool (outside this repository); old sheet [05](../archive/04_execute/steps/05-pictures.md): own picture, limits |
| 06 Landing page online with promo | Preview, publish, at least two promo versions, counts screen, take down | Your page on AIQueue.net and counts only you see | Old sheets [08](../archive/04_execute/steps/08-page-editor.md) and [10](../archive/04_execute/steps/10-online.md) |
| 07 Share out | Caption with page link to the share list | Share from the app; you press send | Old sheets [04](../archive/04_execute/steps/04-phone.md) and [09](../archive/04_execute/steps/09-platforms.md): share rules, link advice |

Connecting your own AI subscription directly needs the home helper, so it arrives in step 08 (architect's choice). Until then you use the Cloudflare model, or copy the writing or picture prompt into your AI app and bring the result back.

Also architect's choices, waiting with the contract: an article becomes a live page in milestone 1, and the new video has words on screen with a voice optional later (TBD).

### Milestone 2: reel to your own video

| Step | Goal | What you see | Reused parts |
|---|---|---|---|
| 08 Home helper | Your computer collects jobs, no open port; your own AI subscription writes drafts | A test job goes from phone to computer and back; a draft written by your subscription | [Command helper](../04_execute/mytake/scripts/lib/axi.mjs), sign-in and limits code |
| 09 Fetch and transcript | yt-dlp, speech to text, concept | Transcript, hook, points and structure of a shared reel | Your reel tool, outside this repository: inspected, it finds and downloads permitted videos, with TikTok and Instagram switched off, and has no transcript or video making |
| 10 Script and scenes | New script from concept and your angle | An editable script, scene by scene, and an editable cover picture | Writing interface of step 04 |
| 11 New video, page and share | New pictures, words on screen, ffmpeg | Your new vertical video on your page, with no original footage; edit script, scenes or cover and remake it | Steps 05 to 07; old sheet [07](../archive/04_execute/steps/07-motion.md) |

### Milestone 3: grow and sell

Platform versions, page editor, looks, scheduling, levels, payment, other people. Not numbered yet. Payment and customer sheets stay private.

## What you are needed for

| Step | From you |
|---|---|
| 02 | Approve step 01 first; yes to a free `workers.dev` address; run the sign-in key command and deploy; share four things from your phone |
| 03 | One real link |
| 04 | Cloudflare account for the AI model; confirm "My style" is what you meant by "my process" |
| 05 | The daily cap |
| 06 | Yes to deploy on AIQueue.net; the promo button's page, or keep the public AIQ-Lite repository page |
| 08 | Choose a subscription; install yt-dlp, ffmpeg and your AI program; answer whether milestone 2 code may be public |

**Address for the phone test (architect's choice, waits for your yes):** share only works from an installed app on a secure (HTTPS) address. Step 02 uses a free `workers.dev` address on your Cloudflare account, deployed by you. A private network between phone and computer is the fallback. Step 02 fixes the sign-in faults, goes online first and then checks how the caller's address is read. Until that check passes online, all callers share one count, so a stranger can lock sign-in for 15 minutes.

The Cloudflare AI models run on Cloudflare even while you develop on your computer, so steps 04 and 05 need your account. Tests use fakes.

## What the next sheets must settle

Step 02:

- Share by GET or POST, against the Origin check.
- How the shared item survives sign-in.
- Where the raw fields show and whether they are stored.
- Web app manifest, icons and cache.
- Database id and storage at deploy.
- Fixes B002 to B007, with tests.

Step 03:

- The content security policy (which outside content a page may load) against showing the publisher's picture.

## Folder map and where code goes

All paths are under `agents/builder/outputs/orchestration/takemix/`.

| Path | Holds |
|---|---|
| `04_execute/mytake/` | **All code while building**, including the home helper |
| `04_execute/steps/` | One sheet per step, and the [build reference](../04_execute/steps/reference.md) |
| `04_execute/receipts/` | What each step did and showed |
| `05_test/`, `06_run/`, `07_debug/` | Test report, live report, bugs |

After testing and your written `approve`, the code moves to `aiq/master/02_workbench/tools/mytake/` at the repository root. A short pointer stays behind. There is one copy only.

## Who does what

| Work | Who |
|---|---|
| Write one step, on its own branch, with the [prompt](opencode-prompt.md) | OpenCode, one writer per step |
| Review it | Claude, never the writer |
| Approve, type secrets, spend, deploy, promote | Luisfe |

## Tests

Tests are written before code, with fake outside services and fictional data. Each sheet names its test IDs, including refusals. Each step runs `npm test` and `npm run check`. Phone, online and real-reel checks are done by you and recorded separately.

## Risks

| Risk | Handling |
|---|---|
| An app sends something else than a link | Step 02 finds out first; copy and paste stays |
| TikTok or Instagram terms likely forbid downloads (not verified) | Not offered to customers until decided |
| Download stops working | Job fails with a reason; no evasion |
| Fetched text tries to command the AI on your computer | Empty folder, tools off; otherwise that program is not used |
| Unexpected cost | Daily cap; no paid use without a yes |
| AI company terms do not allow this use | Check before wiring it in; copied prompt still works |
| A secret or private detail is published | Review before every merge |
| A fetched address reaches a private network | Checks on every redirect |

## Rollback

Before a merge: leave the branch unmerged. After a merge: revert the commits named in the receipt. Online: roll back the deploy. Database restore steps are written with step 06. Media files are not in a database backup.

## Later

Approved earlier, not in any step: finished example first, install offer after value, starting angles, two drafts, style memory, caption file, friend remix, OpenReel editing, the campaign, result comparison, an add-on market, story flow files. Details are in the [previous plan](../archive/03_resolve/mytake-plan-2026-12-29.md#later).
