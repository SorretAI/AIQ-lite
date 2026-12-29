# Step 09 · Seven platforms

*`D` is `agents/builder/outputs/orchestration/takemix`. Commands and short file names on this sheet are relative to the app folder, [`D/04_execute/mytake/`](../../../04_execute/mytake/AGENTS.md). Test IDs keep their earlier `S` prefix.*

**Goal.** Fit each take to X, Instagram, Facebook, YouTube, TikTok, LinkedIn and Threads, each with its own size and voice.

**You will be able to:** See a preview per platform, reword with your own AI by copy and paste, and share or save.

## Reads

[the contract](../../02_contract/mytake-contract-2026-12-29.md), [the build reference](reference-2026-12-29.md), this sheet, `config/site.json`, `src/index.ts`, `src/sources.ts`, `src/access.ts`, `public/drafts.js`, `public/app.js` and `public/sw.js`.

## Steps

1. Write tests first. `public/platforms.json` is a list. Each entry: `{id, label, formats, text_limit, link_advice, status, source, date}`. `status` starts as `check first`, `date` as `2026-12-28`, `source` as the official help page address if you know it for certain, else `unverified general knowledge`. Do not browse.
2. Starting values, all `check first`:

| id | formats | text_limit | link_advice |
|---|---|---|---|
| x | post, preview, loop | 280 | In the post. X charges more for posts with links when a program posts them |
| instagram | post, carousel, reel | 2200 | Not tappable in captions. Print it on the picture. Stories have a link sticker |
| facebook | post, preview, reel | 63206 | In the post. Pages may have a monthly limit on link posts |
| youtube | still, reel | 5000 | In the description. Not clickable under Shorts |
| tiktok | reel, still | 2200 | Not tappable. Print it on the last frame |
| linkedin | post, carousel, loop | 3000 | In the post. Carousel means several images |
| threads | post, loop | 500 | A link attachment works only on text posts |

3. `public/platforms.js`: `countText(platformId, text)`, `textFor(platform, draft, link)`, `fits(platform, text)` and `formatSize(format)`, which gives the pixel size: post and carousel 1080 by 1350, still, reel and loop 1080 by 1920, preview 1200 by 630. Count code points. For `x`, count each link as 23 and write `check first` beside that rule.
4. Voice sheets. Each file has the same five headings: Length, Tone, Format, Hashtags, Link. Write these, in plain words:

| id | Length | Tone | Format | Hashtags | Link |
|---|---|---|---|---|---|
| x | Under the limit, one idea | Direct and quick | Hook first line | At most 1 | At the end |
| instagram | 3 short paragraphs | Warm and visual | Hook, take, question | 3 to 5 at the end | "Link in the picture" |
| facebook | 2 short paragraphs | Friendly, for neighbors | Question at the end | At most 1 | At the end |
| youtube | Title under 100, then 2 lines | Clear and searchable | Title, then description | At most 3 | In description |
| tiktok | 1 or 2 lines | Spoken and playful | Hook first | 3 or fewer | Say it is on the last frame |
| linkedin | 3 to 6 short lines | Useful, work-minded | One lesson, one question | At most 3 | At the end |
| threads | Under 500 | Conversational | One thought, one question | At most 1 | At the end |

5. `GET /api/voices/:platform` needs `voices`. It returns the sheet as `text/plain`. Import the seven files statically in `src/voices.ts`. An unknown platform gets 404. `wrangler types` already declares `*.md`.
6. `public/plus/voices.js`: `buildPrompt(sheet, brandVoice, draft, platform)` asks the person's own AI to reword the hook, take and question, keep the meaning, keep the language, add no facts and stay under the limit. Buttons: Copy prompt, a box to paste the answer, Use this text. `brand_voice` comes from `GET /api/config`, so add it there for `voices` level only. Text per platform is stored in the draft as `platform_text` `{id: string}`.
7. Page: platform tabs for those in `config/site.json`, the fitting picture format, the text with count and limit, link advice, Share and Save files. An edit makes approval stale. Over the limit blocks Share for that platform.
8. Add `platforms.json` and `platforms.js` to `PRECACHE` and raise `CACHE_VERSION`.
9. History by destination, kept on the phone only. It is off until the person turns it on (approved earlier: history and counting are off by default). `public/history.js` keeps, per draft and platform, `drafted`, `shared` or `not_known`. `drafted`: the text was made for that platform, or sent to Postiz as a draft (step 11). `shared`: the share menu took it, shown as "Shared to an app (delivery unknown)". A canceled share stays `drafted`. A destination with no record shows "Not known", never zero and never "not sent". The person can turn history off and delete it.
10. Add `history.js` to `PRECACHE` and raise `CACHE_VERSION`.

### Stop if

- A limit would be written as checked without Luisfe saying so.
- A platform would need an app registration or a key.

## Writes

- The code under [Code goes here](#code-goes-here).
- `D/04_execute/receipts/step-09.md` in the [receipt format](reference-2026-12-29.md#receipt-format). Add: a table of platform, `check first` or `checked`, and what the share menu delivered.
- `D/STATUS.md`: this step's row and the Now table. Never a line under Decisions.
- Commit message: `MyTake step 09: seven platforms and voices`

## Code goes here

Change only these files. A file the step needs that is not listed means STOP.

`D/04_execute/mytake/public/platforms.json`, `D/04_execute/mytake/public/platforms.js`, `D/04_execute/mytake/public/history.js`, `D/04_execute/mytake/config/voices/x.md`, `D/04_execute/mytake/config/voices/instagram.md`, `D/04_execute/mytake/config/voices/facebook.md`, `D/04_execute/mytake/config/voices/youtube.md`, `D/04_execute/mytake/config/voices/tiktok.md`, `D/04_execute/mytake/config/voices/linkedin.md`, `D/04_execute/mytake/config/voices/threads.md`, `D/04_execute/mytake/src/voices.ts`, `D/04_execute/mytake/src/index.ts`, `D/04_execute/mytake/src/sources.ts`, `D/04_execute/mytake/public/drafts.js`, `D/04_execute/mytake/public/plus/voices.js`, `D/04_execute/mytake/public/index.html`, `D/04_execute/mytake/public/app.js`, `D/04_execute/mytake/public/strings.js`, `D/04_execute/mytake/public/style.css`, `D/04_execute/mytake/public/sw.js`, `D/04_execute/mytake/test/free/platforms.test.js`, `D/04_execute/mytake/test/free/history.test.js`, `D/04_execute/mytake/test/server/voices.test.js`.

## Done when

- S09-T1: all seven entries have a source, a date and a status.
- S09-T2: 281 characters for `x` does not fit (refusal).
- S09-T3: `free` gets 403 on a voice sheet (refusal).
- S09-T4: `/api/voices/myspace` gets 404 (refusal).
- S09-T5: `buildPrompt` holds the sheet, the take and "add no facts".
- S09-T6, in `test/server/voices.test.js`: all seven voice sheets exist and have the five headings.
- S09-T7, in `test/free/history.test.js`: with history off, nothing is stored (refusal).
- S09-T8: a canceled share is never `shared` (refusal).
- S09-T9: a destination with no record reads `not_known`, never 0.
- S09-T10, in `test/free/platforms.test.js`: every format of every platform has the pixel size of step 3, and an unknown format has none (refusal).
- S09-T11, in `test/free/platforms.test.js`: each platform's `link_advice` is the text in the table of step 2.
- S09-T12, in `test/server/voices.test.js`: no file under `src/` or `public/`, read as text, names an AI service host: `api.openai.com`, `api.anthropic.com`, `generativelanguage.googleapis.com`, `api.mistral.ai`, `api.cohere.com` or `openrouter.ai` (refusal).

**Allowed case:** the rewrite prompt holds the voice sheet and the take (S09-T5).

**Refusal case:** a `free` caller gets 403 on a voice sheet (S09-T3).

**Commands:** in `D/04_execute/mytake/`, `npm test` and `npm run check` pass, and the receipt shows their real output.

**Check by hand on phone or desktop:** For each platform on the phone: share one test take to a draft or a private post you can delete. Note what the app received (text, picture, video). Posting is Luisfe's choice and action.

## Your decision

Only Luisfe does these:

At the end: open each source address in `public/platforms.json`, correct wrong limits, and write today's date and `checked` for each one.

Then, after the pull request and its independent review, Luisfe answers `approve`, `revise` or `hold`. Merging approves this one step only. It moves no Builder stage. The answer is recorded under Decisions on the [status page](../../../STATUS.md).
