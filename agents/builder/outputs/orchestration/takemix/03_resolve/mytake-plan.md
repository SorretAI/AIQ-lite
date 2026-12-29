---
type: plan
tool: mytake
decision: pending
---
# MyTake · Plan

How the [contract](../02_contract/mytake-contract.md) gets built. It needs your `approve` on the [status page](../STATUS.md), after the contract.

## Order and dependencies

**Changed on 29 December 2026:** reels come first, in steps R1 to R5 of [contract change 01](../02_contract/mytake-contract-change-01.md). They replace steps 09 to 11. Step 12 waits. Articles continue at step 03 afterwards.

Steps 00 (project and health page) and 01 (your sign-in) are built and kept: [00](../04_execute/steps/00-workspace.md), [01](../04_execute/steps/01-sign-in.md). Step 01 is not approved yet. Each step needs the one before it. New sheets are written one at a time after the contract is approved.

This order is the architect's proposal and waits with the contract. It brings your computer and the search tools in early, because the other angles come before your own.

### Milestone 1: article to live page

| Step | Goal | What you see | Reused parts |
|---|---|---|---|
| 02 Share in and small fixes | Fix B002 to B007, then install the app and record what the phone sends | MyTake in your share list; the raw title, text and link from the news feed, Chrome, TikTok and Instagram | Old sheets [02](../archive/04_execute/steps/02-capture.md) (the fixes) and [04](../archive/04_execute/steps/04-phone.md) (install, share, help) |
| 03 Helper and search | Your computer collects jobs, with no open port, and runs your keyword and search tools | You type words on the phone and get results found by your computer | [Command helper](../04_execute/mytake/scripts/lib/axi.mjs), sign-in and limits code; your two tools |
| 04 Read, other angles, truth check | Safe reading, gist, search words, evidence, angle ideas, paste fallback | Title, site, publisher's picture for reference; who else reports it; "not confirmed" when nobody does; 3 to 5 ideas | Old sheet [02](../archive/04_execute/steps/02-capture.md): address checks and page reading; your browser tool |
| 05 Your angle and the draft | Pick or write the angle, "My style", one writing interface | An editable page text, caption and picture description, written by the Cloudflare model, a copied prompt or your subscription | Old sheet [03](../archive/04_execute/steps/03-take.md): drafts, save, approval |
| 06 New picture | One image interface, free allowance only, real-person rule, AI label | A new picture you can redo or replace, or "Copy picture prompt" and bring the result back | Your image tool; old sheet [05](../archive/04_execute/steps/05-pictures.md): own picture, limits |
| 07 Landing page online with promo | Preview, publish, at least two promo versions, counts screen, take down | Your page on AIQueue.net and counts only you see | Old sheets [08](../archive/04_execute/steps/08-page-editor.md) and [10](../archive/04_execute/steps/10-online.md); your browser tool to check the page |
| 08 Share out | Caption with page link to the share list | Share from the app; you press send | Old sheets [04](../archive/04_execute/steps/04-phone.md) and [09](../archive/04_execute/steps/09-platforms.md): share rules, link advice |

### Milestone 2: reel to your own video

| Step | Goal | What you see | Reused parts |
|---|---|---|---|
| 09 Fetch and transcript | yt-dlp, speech to text, concept, the same search and evidence, 7-day clean-up | Transcript, hook, points and structure of a shared reel, with other reports and angles | Your reel tool's approach; steps 03 and 04 |
| 10 Script and reusable footage | New script from concept and your angle; footage whose license allows reuse | An editable script, scene by scene, footage with credit, and an editable cover picture | Writing interface of step 05; your reel tool, which finds reusable footage |
| 11 New video, page and share | New pictures, moving graphics from code (Lobster and C++ libraries), words on screen, ffmpeg | Your new vertical video on your page; edit script, scenes or cover and remake it | Steps 06 to 08; old sheet [07](../archive/04_execute/steps/07-motion.md) |
| 12 Picture to video | One low-cost service, off until you set a daily limit | A picture that moves, with the cost shown before you say yes | Image interface of step 06. Hugging Face, MuAPI and fal.ai are compared first |

### Milestone 3: your own media machine, then grow and sell

| Step | Goal |
|---|---|
| 13 More services | Other picture and video services behind the same request |
| 14 Rented GPU | An image with a ComfyUI workflow is prepared in Kaggle. MyTake starts the GPU, the workflow runs without a screen, the results come back, and it turns off. Suggested: ComfyUI alone. SwarmUI and Pinokio are compared in its sheet |
| 15 Grow and sell | More promo tests, platform versions, page editor, looks, scheduling, levels, payment, other people. Will be split. Payment and customer sheets stay private |

These steps need more contract rows and your approval first.

## Your tools, joined step by step

| Tool (outside this repository) | Joins |
|---|---|
| Search, keywords | 03 |
| Browser run by a program | 04, 07 |
| Pictures | 06 |
| Reels | 09, 10 |
| Lobster and C++ drawing programs, still to be built | 11 |
| Kaggle-prepared ComfyUI image on a rented GPU, still to be built | 14 |

## What you are needed for

| Step | From you |
|---|---|
| 02 | Approve step 01 first; run the sign-in key command and the deploy to a free `workers.dev` address; share four things from your phone |
| 03 | Type the helper's key and settings on your computer; keep it on |
| 04 | Cloudflare account for the AI model; one real link |
| 05 | Choose a subscription if you want one; write "My style" |
| 06 | One look at a real picture |
| 07 | Yes to deploy on AIQueue.net |
| 09 | Decide whether the code for reels and paid features may be public; install yt-dlp, ffmpeg and speech to text |
| 12 | Choose the service and the daily limit |

**Address for the phone test:** share only works from an installed app on a secure (HTTPS) address. You chose a free `workers.dev` address on your Cloudflare account, deployed by you. Step 02 fixes the sign-in faults, goes online first and then checks how the caller's address is read. Until that check passes online, all callers share one count, so a stranger can lock sign-in for 15 minutes.

The Cloudflare AI models run on Cloudflare even while you develop on your computer, so steps 04 to 06 need your account. Tests use fakes.

## What the next sheets must settle

Step 02:

- Share by GET or POST, against the Origin check.
- How the shared item survives sign-in.
- Where the raw fields show and whether they are stored.
- Web app manifest, icons and cache.
- Database id and storage at deploy.
- Fixes B002 to B007, with tests.

Step 03:

- The helper's key, and how its requests pass the Origin check.
- How often it asks for work, against Cloudflare's free request count.
- The settings file: where it sits, and the fictional example.
- How a stuck job is given back.

Step 04:

- The content security policy (which outside content a page may load) against showing the publisher's picture.
- Which Cloudflare text model writes the gist, proposes search words, groups the links and writes the ideas. Step 05 adds the other providers and "My style".
- How a date reaches the evidence list.

## Folder map and where code goes

All paths are under `agents/builder/outputs/orchestration/takemix/`.

| Path | Holds |
|---|---|
| `04_execute/mytake/` | **All public code while building**, with the home helper in `helper/`. Code for reels and paid features waits for your decision before step 09 |
| `04_execute/steps/` | One sheet per step, and the [build reference](../04_execute/steps/reference.md) |
| `04_execute/receipts/` | What each step did and showed |
| `05_test/`, `06_run/`, `07_debug/` | Test report, live report, bugs |

After testing and your written `approve`, the code moves to `aiq/master/02_workbench/tools/mytake/` at the repository root. A short pointer stays behind. There is one copy only.

## Who does what

| Work | Who |
|---|---|
| Write one step with the [prompt](opencode-prompt.md): files and tests only | OpenCode without a screen, one writer per step |
| Start OpenCode, run the tests again, commit with `jj` | Claude |
| Review it | A different agent, never the writer |
| Push and pull request | Claude, after your yes |
| Approve, type secrets, spend, deploy, promote | Luisfe |

## Tests

Tests are written before code, with fake outside services, fake tools and fictional data. Each sheet names its test IDs, including refusals. Each step runs `npm test` and `npm run check`. Phone, online, real-search and real-reel checks are done by you or with your yes, and recorded separately.

## Risks

| Risk | Handling |
|---|---|
| An app sends something else than a link | Step 02 finds out first; copy and paste stays |
| Your computer is off | Jobs wait; writing and publishing still work |
| Search results are thin, wrong or biased | Links are shown, no verdict; you can edit the words and search again |
| A search tool is slow or stops | Time limit per job; the story goes on without it |
| Found media is not really free to use | License, author and link are kept; unclear means link only |
| An AI picture passes as news about a real person | Drawn style only (architect's limit), AI label |
| TikTok or Instagram terms likely forbid downloads (not verified) | Not offered to customers until decided |
| Download stops working | Job fails with a reason; no evasion |
| Fetched text tries to command the AI or the helper | It is data; the AI has no tools; the helper starts only listed programs |
| Unexpected cost, or a rented GPU left on | Paid limit 0 until you set it, a yes per paid call, a time limit and automatic off |
| AI company terms do not allow this use | Check before wiring it in; copied prompt still works |
| A secret, private tool name or path is published | Review before every push |
| A fetched address reaches a private network | Checks on every redirect |

## Rollback

Before a merge: leave the branch unmerged. After a merge: revert the commits named in the receipt. Online: roll back the deploy. Helper: stop it; jobs wait. Database restore steps are written with step 07. Media files are not in a database backup.

## Later

Approved earlier, not in any step: finished example first, install offer after value, two drafts, style memory beyond "My style", caption file, friend remix, OpenReel editing, the campaign, result comparison, an add-on market, story flow files. Details are in the [older plan](../archive/03_resolve/mytake-plan-2026-12-29.md#later).
