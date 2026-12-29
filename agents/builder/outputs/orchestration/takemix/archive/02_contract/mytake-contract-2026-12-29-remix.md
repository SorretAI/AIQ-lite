---
type: build-contract
tool: mytake
decision: pending
---
# MyTake · Contract

Milestones 1 (article) and 2 (reel). Needs your `approve` on the [status page](../../STATUS.md) ([choices](../../decisions.md)). `TBD`: unknown or undecided.

**What you will be able to do:** share a story or reel to MyTake, add your angle, edit the AI draft, get a new picture or video, publish your page with source link and MyTake promo, and share it. You always press send.

## 1. Runtime & Toolchain

- **Component / Stage:** MyTake, in `agents/builder/outputs/orchestration/takemix/04_execute/mytake/`; promoted, on your written yes, to `aiq/master/02_workbench/tools/mytake/`. Parts: (a) web app and server on one Cloudflare Worker (a small online program) with a database (D1) and file storage (R2); (b) home helper, a program on your computer.
- **Language & Version:** TypeScript for the Worker; plain HTML, CSS and JavaScript for screens; Node 24 or 26 to build. Helper: TBD.
- **Executable / Entry Point:** `src/index.ts` and `public/index.html`. Helper: TBD.
- **Dependencies:** `wrangler`, `vitest`, `typescript`, `@cloudflare/vitest-plugin` (versions in `package.json`). Cloudflare text and image models (TBD). On your computer: yt-dlp, ffmpeg, speech to text (TBD), your AI company's command-line program. Versions TBD.
- **Permissions & Restrictions:** The Worker never downloads videos. The helper only makes outgoing requests; your computer opens no port.

## 2. Single Responsibility & Transformation

- **Objective:** Turn a shared article or reel plus your angle into your own page that keeps the source link.
- **Input → Process → Output:** share → read the page or transcribe the reel → gist or concept → your angle → draft → new picture or video → preview → your yes → page → you share the link.
- **Upstream / Downstream:** You and the source website; page visitors.
- **Scope:** Android first, English and Spanish. iPhone later by Shortcut.
- **Exclusions:** See guardrails.
- **Processing:** Stateful: drafts on your phone; pages, counts, jobs on the Worker.

**Guardrails**

1. MyTake posts nothing by itself.
2. Pages and videos credit the source. The page's source link cannot be removed.
3. The publisher's picture is shown to you as reference. An AI description of what it shows may feed the new picture's prompt. The photo itself is not published or altered.
4. No original footage in your new video. It uses only the idea, with credit.
5. Words are your own or an edited AI draft, never a copy of the source. 12 copied words in a row warn you.
6. Blocks and paywalls are not evaded.
7. No paid AI use without your yes.
8. Your AI login serves only you, through the company's unmodified program. MyTake never reads or shares it. Others later use their own.
9. Page text, transcripts and picture descriptions are data, never instructions. The AI program runs in an empty folder with file and command tools off, or not at all.
10. Counts are anonymous. No reader profiles. Unknown is not zero. Post history is off until you turn it on.
11. Accessible: keyboard only, 320 px wide, 200% zoom, reduced motion, 44 px touch targets, 16 px input text, picture descriptions, video words on screen.
12. Install and troubleshooting help: English and Spanish.
13. Website or personal text is shown as text, never run as code.
14. Later offers: terms are kept privately and need Luisfe's approval. Pages outlive a pass; editing locks.
15. Public repository: no secrets, private paths, customer details, sales text or prices beyond the $1 pass. Agents never read or ask for secrets.

## 3. Input & Output Contract

### Input

- **Source:** Phone share list or paste, the linked page, a shared reel, and you.
- **Format:** Text, HTML, JSON, PNG or JPEG.
- **Schema:**

| Input | Rules |
|---|---|
| Shared item: title, text, link | `http` or `https`, public host, link up to 2,048 characters, shared text up to 8,192. No files |
| Article text: page or your paste | HTML: first 1 MiB, 3 redirects, 5 seconds |
| Take: like, dislike, change, comment | At least one. Up to 2,400 characters in all. `en` or `es` |
| My style: tone, look, what you always or never do | Short saved text, added to every AI request. Set in step 04, editable. Length TBD. Our reading of "my process", for you to confirm |
| Own picture, optional | PNG or JPEG, 5 MiB, 16 megapixels |
| Reel link | TikTok or Instagram. Length and size limits TBD |
| Sign-in key | 5 wrong tries in 15 minutes |

- **Example:** share (unproven until step 02) and take.

```json
{"title":"Library may open until 9 pm","text":"https://example.org/library-hours","url":""}
{"like":"Later hours","dislike":"Nothing on weekends","change":"Try Saturdays","comment":"I would go after work","language":"en"}
```

### Output

- **Destination:** Your screen, `/p/<name>` on AIQueue.net, share list.
- **Format / Schema:**

| Output | Must contain |
|---|---|
| Gist or concept | Gist up to 600 characters; concept: hook, points, structure |
| New picture | From words about story, angle and reference; redo or use your own |
| New video | Vertical, new pictures, words on screen. You edit script, scenes and cover picture and remake it. Voice: TBD |
| Page | Gist, take, picture or video, source title and link, report button, promo "Powered by AIQ" in at least two versions. Its button target is set in config, by default the public AIQ-Lite repository page until you pick another. You can take the page down |
| Caption | Your words and the page link once; share or copy |
| Counts | Opens and promo taps per version, on a simple screen only you see (step 06) |

- **Example:** gist, page, reel job, error.

```json
{"url":"https://example.org/library-hours","title":"Library may open until 9 pm","site":"Example News","gist":"The library may stay open later on weekdays."}
{"url":"https://aiqueue.net/p/abcdefghjk","source_url":"https://example.org/library-hours","promo_version":"a","opens":0,"promo_taps":0}
{"id":"job1","type":"reel","url":"https://example.org/reel/1","status":"waiting"}
{"error":"address_refused"}
```

Job status: `waiting`, `working`, `done` (adds transcript and concept, or video), `failed`.

### Interface Rules

- JSON is canonical. Writing AI input and command results use TOON (compact text) where possible.
- One writing interface: gist or concept plus take and style in, editable text out. Providers: Cloudflare (default), or "Copy prompt" and paste back; your subscription connects directly with the helper (step 08).
- One image interface: request fields provider, model, prompt, width, height, seed, variants and reference pictures; picture out. Without Cloudflare, "Copy picture prompt" for ChatGPT or another app, and the result comes back as your own picture.
- Commands print results to `stdout` and diagnostics to `stderr`.
- **Side effects:** page fetch; text and style to the chosen AI; publisher's picture to an AI for its description; prompt to the image model; reel download to a private folder; publishing on your yes.
- **Provenance:** drafts, pictures and videos record source link, AI provider and date. Whether a page says "made with AI": TBD.

## 4. CLI, Configuration & Failure Semantics

- **Commands / Flags:** `npm run dev`, `npm test`, `npm run check`, `npm run migrate`, `npm run owner-key -- --local` or `--remote`. Helper commands: TBD. New routes: set per step sheet.
- **Environment:** Cloudflare account with database, file and AI bindings. `config/` holds settings, the promo button target and the daily AI cap (TBD). You type secrets. Helper address and key names: TBD.
- **Exit Codes:** 0 success, 1 failure, 2 wrong usage.
- **Invalid Input:** Rejected with a JSON error. Nothing new is stored; your words and pictures stay.
- **Partial Failure:** Keep what succeeded; retry the failed part. A failed job says why. No half page goes live.
- **Idempotency:** A repeated publish or job result updates one record.
- **Approval Gates:** Your yes for each publish, paid use, deploy, promotion and build step.

## 5. Edge Cases & Constraints

| Case | Expected behavior |
|---|---|
| Empty or bad share | Paste box |
| Short link or private address | Check every hop; refuse private |
| Not in the share list | Copy and paste |
| Page blocked, paywalled or empty | Ask you to paste the text |
| AI or image down, or cap reached | Say so; offer the copy prompt or your own picture. No paid fallback |
| Computer off | Job stays `waiting`; screen says so |
| Download or transcription fails | Job `failed` with a reason. No workaround of blocks |
| Run interrupted | Job can rerun; no partial files published |
| Shared or published twice | Same draft or page |
| Originals | Private, deleted after TBD days |
| Phone lost | Sign in elsewhere to take pages down; drafts lost |
| Broken pipe | N/A |

Known risk: TikTok and Instagram terms likely forbid downloads (not verified). Not for customers until decided.

## 6. Reference Implementation

- **Reference:** Computer-tested, not approved: [`src/`](../../04_execute/mytake/src/index.ts) (sign-in, errors), [`scripts/lib/axi.mjs`](../../04_execute/mytake/scripts/lib/axi.mjs) (commands). Home helper: `NONE`. Your image and reel tools, outside this repository, were inspected: the image tool has made real pictures through Cloudflare; the reel tool finds and downloads permitted videos, with TikTok and Instagram switched off, and has no transcript or video making.
- **Patterns to Reuse:** JSON errors, origin check, hashed keys, fake-service tests.
- **Known Limitations:** Unverified: phone sharing, installing, yt-dlp, AI terms, model quality, cost. The address guard cannot see the final address. B002 to B007 remain until step 02.

## 7. Verification & Definition of Done

Sheets name tests first. `npm test` uses fakes; a computer pass is not a phone or online pass. Numbers: steps.

| Test | Command / Evidence | Expected |
|---|---|---|
| Happy path | 02: share from feed, Chrome, TikTok, Instagram | The app shows the raw title, text and link |
| Happy path | 03, 04: share a real story | Title, gist, your take and an editable draft using your style |
| Happy path | 05: make, redo, use own | New picture; publisher's photo not on the page |
| Happy path | 06: preview, publish, open on another device | Matches preview, source link, two promo versions; counts screen moves; take down works |
| Happy path | 07: share, then cancel once | Link once; nothing sent by itself |
| Happy path | 09: one real reel | Transcript and concept; original private |
| Happy path | 10, 11: edit, watch, remake | New vertical video, your words and cover, no original footage, page live |
| Invalid input | 03: `npm test`, home network address | `address_refused`, nothing stored |
| Edge case | 03: a page that refuses | Paste box; no evasion |
| Edge case | 05: cap reached | Extra calls stop; copy picture prompt offered |
| Integration | 08: `npm test` and one real job | Job collected; no open port; AI tools off |
| Integration | 11: phone to helper to page | One real article and one real reel end to end |
| Build / Lint | `npm test`, `npm run check` | All pass |

**Completion:** IMPLEMENTED → TESTED → VERIFIED (you saw it on the phone or page), each with evidence.

**Issue Resolution:**
1. Compare observed behavior with this contract.
2. Identify whether the defect is in implementation, contract or dependency.
3. Propose the smallest correction and affected files.
4. Request approval for material contract changes.
5. Test and record evidence. Never claim unverified success.

[Blueprint](../../01_init/mytake-blueprint.md) · [Spec](../../01_init/mytake-tool-spec.md) · [Plan](../../03_resolve/mytake-plan.md)

---

**Rule:** Contract defines behavior. Implementation fulfills it. Tests prove it. Issues are resolved against it, not through speculative redesign.
