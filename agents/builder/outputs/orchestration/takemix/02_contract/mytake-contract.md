---
type: build-contract
tool: mytake
decision: pending
---
# MyTake · Contract

Covers milestones 1 (article), 2 (reel) and the outline of 3. Needs your `approve` on the [status page](../STATUS.md) ([choices](../decisions.md)). `TBD`: unknown or undecided.

**What you will be able to do:** share a story or reel to MyTake, see who else reports it and other angles, pick or write your angle, edit the AI draft, get a new picture or video, publish your page with the source link and the MyTake promo, and share it. You always press send.

## 1. Runtime & Toolchain

- **Component / Stage:** MyTake, in `agents/builder/outputs/orchestration/takemix/04_execute/mytake/`; promoted, on your written yes, to `aiq/master/02_workbench/tools/mytake/`. Parts: (a) web app and server on one Cloudflare Worker (a small online program) with a database (D1) and file storage (R2); (b) home helper, a program on your computer that runs your own tools.
- **Language & Version:** TypeScript for the Worker; plain HTML, CSS and JavaScript for screens; JavaScript on Node 24 or 26 for the helper and for building.
- **Executable / Entry Point:** `src/index.ts`, `public/index.html` and, from step 03, `helper/index.mjs`.
- **Dependencies:** `wrangler`, `vitest`, `typescript`, `@cloudflare/vitest-plugin` (versions in `package.json`). A Cloudflare text model (chosen in the sheet of step 04). On your computer, joined step by step: a search tool with its own search server, a keyword tool, an image tool, a program-run browser, a reel tool, yt-dlp, speech to text (TBD), ffmpeg, drawing programs in Lobster and C++, and your AI company's own program. Versions are pinned in the sheet that adds each one.
- **Permissions & Restrictions:** The Worker never downloads videos. The helper only makes outgoing requests; your computer opens no port. Your tools are private and stay outside this repository. The app knows only the [tool requests](#tool-requests) below.

## 2. Single Responsibility & Transformation

- **Objective:** Turn a shared article or reel plus your angle into your own page that keeps the source link.
- **Input → Process → Output:** share → read the page or transcribe the reel → gist or concept → search for other reports, angles and media → evidence and angle ideas → your angle → draft → new picture or video → preview → your yes → page → you share the link.
- **Upstream / Downstream:** You, the source website and your search server; page visitors.
- **Scope:** Android first, English and Spanish. iPhone later by Shortcut.
- **Exclusions:** See guardrails.
- **Processing:** Stateful: drafts on your phone; pages, counts and jobs on the Worker.

**Guardrails**

1. MyTake posts nothing by itself.
2. Pages and videos credit the source. The page's source link cannot be removed.
3. The publisher's picture is shown to you as reference. An AI description of what it shows may feed the new picture's prompt. The photo itself is never published, altered or sent to an image service as a reference picture.
4. No footage from the shared reel in your new video. It uses only the idea, with credit.
5. The truth check shows evidence with links and says "not confirmed" when that is so. It never says "true" or "fake". You decide what to publish.
6. Found pictures and footage are copied only when their license allows reuse, with author, license and link kept. Everything else is only linked.
7. Real people are allowed: their names, their story, and reusable real photos and footage with credit. **Architect's limit, not Luisfe's wish:** an AI picture or video of a real person is clearly drawn, never realistic, and no AI voice imitates one. Luisfe answered "we can do real people why not"; the reason for the limit is in the [decisions](../decisions.md#recommended-not-confirmed).
8. Pictures and videos made with AI say so on the page and in the video.
9. Words are your own or an edited AI draft, never a copy of the source. 12 copied words in a row warn you.
10. Blocks and paywalls are not evaded, also not with the program-run browser.
11. Paid services are off: the daily limit is 0 until you choose a service and set a limit. Then each paid call shows its estimated cost and needs your yes. A used-up free allowance stops; it never turns into a paid call.
12. Your AI login serves only you, through the company's unmodified program. MyTake never reads or shares it. Others later use their own.
13. Page text, search results, transcripts and picture descriptions are data, never instructions. The AI program runs in an empty folder with file and command tools off, or not at all.
14. The helper runs only tools you listed in its settings, with arguments as a list, never as a shell line. Nothing from the web or the phone can choose a program or a path.
15. Counts are anonymous. No reader profiles. Unknown is not zero. Post history is off until you turn it on.
16. Accessible: keyboard only, 320 px wide, 200% zoom, reduced motion, 44 px touch targets, 16 px input text, picture descriptions, video words on screen.
17. Install and troubleshooting help: English and Spanish.
18. Website or personal text is shown as text, never run as code.
19. Later offers: terms are kept privately and need Luisfe's approval. Pages outlive a pass; editing locks.
20. Public repository: no secrets, private tool names or paths, customer details, sales text or prices beyond the $1 pass. Agents never read or ask for secrets. Code for reels and paid features is not published until Luisfe decides, before step 09.

**Added by the architect.** Luisfe did not ask for these; approving the contract accepts them: the limit in rule 7, the AI labels (8), the copied-words warning (9), the yes for each paid call (11), the helper's safety rules (13, 14), the accessibility list (16), help in two languages (17), words on screen in videos, the report button, the size and count limits in section 3 and the time limits in section 5.

## 3. Input & Output Contract

### Input

- **Source:** Phone share list or paste, the linked page, a shared reel, your search server, and you.
- **Format:** Text, HTML, JSON, PNG or JPEG.
- **Schema:**

| Input | Rules |
|---|---|
| Shared item: title, text, link | `http` or `https`, public host, link up to 2,048 characters, shared text up to 8,192. No files |
| Article text: page or your paste | HTML: first 1 MiB, 3 redirects, 5 seconds |
| Search words | Up to 6 per story, from the writing AI in the story's language. For an English story the keyword tool adds up to 3. You can edit them and search again |
| Take: a picked angle idea, or like, dislike, change, comment | At least one. Up to 2,400 characters in all. `en` or `es` |
| My style: tone, look, what you always or never do | One saved text, up to 1,000 characters, added to every AI request. Set in step 05, editable |
| Own picture, optional | PNG or JPEG, 5 MiB, 16 megapixels |
| Reel link | TikTok or Instagram. Length and size limits TBD in step 09 |
| Sign-in key | 5 wrong tries in 15 minutes |

- **Example:** share (unproven until step 02) and take.

```json
{"title":"Library gets a robot dog","text":"https://example.org/robot-dog","url":""}
{"angle_id":"a2","like":"Children will read more","dislike":"","change":"Let kids name it","comment":"I would visit","language":"en"}
```

### Output

- **Destination:** Your screen, `/p/<name>` on AIQueue.net, share list.
- **Format / Schema:**

| Output | Must contain |
|---|---|
| Gist or concept | Gist up to 600 characters; concept: hook, points, structure |
| Evidence | Other reports with title, site, link and date if known, grouped as supports, contradicts or background. One line: how many other sites report it, or "not confirmed". You can move or remove a link |
| Angle ideas | 3 to 5, each one sentence with the links it came from. You pick one, change it or write your own |
| Found media | Link, author, license and source. Marked "may be reused" or "link only". License unknown means link only. For articles, found pictures are links only until step 10 adds the license check |
| New picture | From words about story, angle and reference; redo or use your own |
| New video | Vertical, from new pictures, code-made moving graphics and reusable footage with credit; words on screen. You edit script, scenes and cover picture and remake it. Later also moving shots made from a picture. Voice: TBD |
| Page | Gist, take, picture or video with its description and AI label, source title and link, credits, report button, promo "Powered by AIQ" in at least two versions. Its button opens the public AIQ-Lite repository page until you pick another. You can take the page down |
| Caption | Your words and the page link once; share or copy |
| Counts | Opens and promo taps per version, on a simple screen only you see (step 07) |

- **Example:** gist, evidence, angle idea, page, job, error.

```json
{"url":"https://example.org/robot-dog","title":"Library gets a robot dog","site":"Example News","gist":"A library will try a robot dog that listens to children read."}
{"status":"not_confirmed","other_sites":0,"links":[{"title":"Robot dogs in schools","url":"https://example.com/schools","site":"Example Daily","date":null,"group":"background"}]}
{"id":"a2","text":"Would you rather read to a robot or to a friend?","links":["https://example.com/schools"]}
{"url":"https://aiqueue.net/p/abcdefghjk","source_url":"https://example.org/robot-dog","promo_version":"a","opens":0,"promo_taps":0}
{"id":"job1","type":"search","status":"waiting"}
{"error":"address_refused"}
```

Evidence status: `reported_elsewhere`, `disputed` (at least one link contradicts it) or `not_confirmed`. When no search ran, it says "not checked".

### Tool requests

What the app sends to a tool on your computer through the helper, and what it takes back. Any tool with the same shape fits. All results are checked; a field that breaks the rules is dropped.

| Request | Sends | Gets back | From step |
|---|---|---|---|
| `keywords` | text, language `en` | up to 20 phrases with scores | 03 |
| `search` | one query, language, time range, category | up to 10 results: title, link, summary, date if known | 03 |
| `page` | one public link | the text of a page that needs a real browser | 04 |
| `write` | gist or concept, evidence, take, style, language | editable text | 05 |
| `image` | provider, model, prompt, style, `real_person` yes or no, width, height, seed, variants, reference pictures (your own only) | PNG or JPEG files, provider, model | 06 |
| `page_check` | one MyTake page link | loads or not, broken parts | 07 |
| `reel` | one reel link, fetched with yt-dlp or a similar script | transcript; the video stays on the computer | 09 |
| `footage` | one query | links with author and license | 10 |
| `draw`, `video` | scenes, pictures, words, size | an MP4 video | 11 |
| `image_to_video` | one picture, prompt, seconds | an MP4 clip, provider, cost | 12 |
| `gpu` | workflow name, prompt, pictures, longest run time | pictures or MP4 clips, minutes used, cost, and that the GPU is off | 14 |

`draw`, `video`, `image_to_video` and `gpu` carry `style` and `real_person` too, and rule 7 holds for them as for `image`. Reusable real footage is cut and captioned, not turned into new AI scenes of that person.

Job status: `waiting`, `working`, `done` or `failed` with a reason.

### Interface Rules

- JSON is canonical. Text given to a writing AI and command results use TOON (compact text) where possible.
- One writing interface. Providers: a Cloudflare text model (default), "Copy prompt" and paste back, or your own subscription through the helper once its terms are checked (step 05). The subscription writes and rewrites the page text, scripts, scenes and picture prompts. If its program can also make pictures, it joins the image interface; if not, copy the prompt into its app.
- One image interface. First your image tool with Cloudflare's models. Others join behind the same request, chosen for cost: Hugging Face, MuAPI or fal.ai, then your own media machine: MyTake starts a rented GPU with an image and ComfyUI workflow prepared in Kaggle, much like FreeFlow Studio does (step 14). Without any, "Copy picture prompt" and bring the result back as your own picture.
- Commands print results to `stdout` and diagnostics to `stderr`.
- **Side effects:** page fetch; search words to your search server, which passes them to search engines; text and style to the chosen AI; publisher's picture to an AI for its description; prompt to the image service; reel download to a private folder; publishing on your yes.
- **Provenance:** drafts, pictures and videos record source link, provider, model and date. Evidence and found media record the query and when it was found.

## 4. CLI, Configuration & Failure Semantics

- **Commands / Flags:** `npm run dev`, `npm test`, `npm run check`, `npm run migrate`, `npm run owner-key -- --local` or `--remote`. From step 03: `npm run helper` (home view, changes nothing), `npm run helper -- --run` (collects jobs until stopped), `npm run helper -- --once` (at most one job), `npm run helper -- --check` (says which tools start). New routes: set per step sheet.
- **Environment:** Cloudflare account with database, file and AI bindings. `config/` holds public settings, the promo button target, the free daily count per service (TBD, text in step 04, pictures in step 06) and the paid daily limit, 0. Helper settings and its key sit in a file on your computer outside this repository; the example file holds fictional values. You type secrets.
- **Exit Codes:** 0 success, 1 failure, 2 wrong usage.
- **Invalid Input:** Rejected with a JSON error. Nothing new is stored; your words and pictures stay.
- **Partial Failure:** Keep what succeeded; retry the failed part. If some searches fail, show the others and say how many failed. No half page goes live.
- **Idempotency:** A repeated publish or job result updates one record.
- **Approval Gates:** Your yes for each publish, paid call, deploy, promotion and build step. Starting a rented GPU is a paid call.

## 5. Edge Cases & Constraints

| Case | Expected behavior |
|---|---|
| Empty or bad share | Paste box |
| Short link or private address | Check every hop; refuse private |
| Not in the share list | Copy and paste |
| Page blocked, paywalled or empty | Ask you to paste the text |
| Computer off | Job stays `waiting` and the screen says so. You can go on without search and picture; the page then needs your own picture or none |
| A tool is missing, broken or slow | Job `failed` with the tool's request name. Time limits: keywords 60 seconds, one search 15, picture 120; others in their sheet |
| Search finds nothing | "Not confirmed. No other reports found." Angle ideas come from the story alone |
| Keyword tool on a Spanish or very short story | Skipped; the AI's search words are used |
| License missing or unclear | Link only |
| Picture of a real person (rule 7) | You tick "shows a real person"; a name found in the story ticks it for you. Then only drawn styles are sent; another style is refused with `real_person_realistic` and a drawn one is offered. It can miss a name |
| AI or image down, or free allowance used up | Say so; offer the copy prompt or your own picture. No paid fallback |
| Paid service asked for while the limit is 0 | Refused with `paid_off`; nothing is sent |
| Download or transcription fails | Job `failed` with a reason. No workaround of blocks |
| Run interrupted | Job can rerun; no partial files published |
| Rented GPU (step 14) | Has a time limit and is turned off after the job, also when it fails; the screen shows if it is still on |
| Shared or published twice | Same draft or page |
| Downloaded originals | Private, on your computer, deleted after 7 days |
| Phone lost | Sign in elsewhere to take pages down; drafts lost |
| Broken pipe | Helper commands stop quietly with exit 0 |

Known risk: TikTok and Instagram terms likely forbid downloads (not verified). Not for customers until decided.

## 6. Reference Implementation

- **Reference:** Computer-tested, not approved: [`src/`](../04_execute/mytake/src/index.ts) (sign-in, errors), [`scripts/lib/axi.mjs`](../04_execute/mytake/scripts/lib/axi.mjs) (commands). Home helper: `NONE`.
- **Your tools, outside this repository:** inspected on 29 December against the [tool requests](#tool-requests). The keyword and search tools fit together without a live search. MyTake sends one search at a time, because only that way can it set language, time range and category.
- **Patterns to Reuse:** JSON errors, origin check, hashed keys, fake-service tests.
- **Known Limitations:** Unverified: phone sharing, installing, yt-dlp, AI terms, model quality, cost, whether search results carry dates. Not built anywhere yet: the truth check, speech to text, page publishing, code-made graphics, the Kaggle-prepared image and the rented GPU part. The address guard cannot see the final address. B002 to B007 remain until step 02.

## 7. Verification & Definition of Done

Sheets name tests first. `npm test` uses fakes, also for every tool on your computer; a computer pass is not a phone or online pass. Numbers are steps.

| Test | Command / Evidence | Expected |
|---|---|---|
| Happy path | 02: share from feed, Chrome, TikTok, Instagram | The app shows the raw title, text and link |
| Happy path | 04: share a real story | Title, gist, other reports with links, a status and 3 to 5 angle ideas |
| Happy path | 05: pick an idea, then write your own | An editable draft using your take and style |
| Happy path | 06: make, redo, use own | New picture with AI label; publisher's photo not on the page |
| Happy path | 07: preview, publish, open on another device | Matches preview, source link, two promo versions; counts screen moves; take down works |
| Happy path | 08: share, then cancel once | Link once; nothing sent by itself |
| Happy path | 09: one real reel | Transcript and concept; original only on your computer |
| Happy path | 10, 11: edit, watch, remake | New vertical video, your words and cover, reused footage credited, none from the shared reel, page live |
| Happy path | 12: one picture, after your yes to the cost | A short clip; cost recorded |
| Invalid input | 04: `npm test`, home network address | `address_refused`, nothing stored |
| Invalid input | 03: `npm test`, a job naming an unlisted tool | Job `failed`; no program started |
| Refusal | 04: `npm test`, no other report found | `not_confirmed`; the words "true" and "fake" never appear as a verdict |
| Refusal | 06, 11, 12: `npm test`, `real_person` yes with a photo style | `real_person_realistic`, no request sent |
| Refusal | 06: `npm test`, publisher's photo as reference picture | Refused, no request sent |
| Refusal | 06: `npm test`, free allowance used up | Stops, copy prompt offered, no paid call |
| Refusal | 06, 12: `npm test`, paid service with limit 0 | `paid_off`, no request sent |
| Refusal | 10: `npm test`, footage without a license | Link only, no file saved |
| Edge case | 04: a page that refuses | Paste box; no evasion |
| Edge case | 04: computer off | `waiting` shown; you can go on |
| Edge case | 09: `npm test` with a fake clock, original 7 days old | Deleted |
| Security | 03: `npm test`, search words with shell signs such as `; rm` | Passed as one plain argument; no shell |
| Security | 04, 05: `npm test`, page text that gives orders to the AI; text with HTML | Kept as data; shown as text |
| Security | 05: `npm test`, writing program started by the helper | Empty folder, tools off, else refused |
| Rules | 07: `npm test`, post history before you turn it on | Nothing recorded |
| Refusal | 12: `npm test`, paid call without your yes to its cost | No request sent |
| Rules | 05: `npm test`, 12 words copied from the source | Warning shown |
| Rules | 07: `npm test`, page without its source link; same publish twice; counts request | Refused; one page; no visitor data stored, unknown not shown as 0 |
| Rules | 06, 07, 11: `npm test`, AI picture or video | AI label present |
| Accessibility and help | 02, 04 to 08, 11: `npm test` for sizes and labels; you check keyboard, 320 px and 200% zoom | All reachable; help in English and Spanish |
| Integration | 03: `npm run helper -- --check`, by Claude | Says which tools start |
| Integration | 03: one real search from the phone, by you | Results come back; no open port |
| Integration | 08 and 11: phone to helper to page | One real article and one real reel end to end |
| Build / Lint | `npm test`, `npm run check` | All pass |

Steps 13 to 15 get their own rows, and your approval, before they start.

**Completion:** IMPLEMENTED → TESTED → VERIFIED (you saw it on the phone or page), each with evidence.

**Issue Resolution:**
1. Compare observed behavior with this contract.
2. Identify whether the defect is in implementation, contract or dependency.
3. Propose the smallest correction and affected files.
4. Request approval for material contract changes.
5. Test and record evidence. Never claim unverified success.

[Blueprint](../01_init/mytake-blueprint.md) · [Spec](../01_init/mytake-tool-spec.md) · [Plan](../03_resolve/mytake-plan.md)

---

**Rule:** Contract defines behavior. Implementation fulfills it. Tests prove it. Issues are resolved against it, not through speculative redesign.
