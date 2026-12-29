# Step 08 · Page and editor

*`D` is `agents/builder/outputs/orchestration/takemix`. Commands and short file names on this sheet are relative to the app folder, [`D/04_execute/mytake/`](../../../04_execute/mytake/AGENTS.md). Test IDs keep their earlier `S` prefix.*

**Goal.** Publish a take as a web page with the original link, and let the owner steer its layout.

**You will be able to:** Publish on the computer, open the page, start a new take from it, report it and take it down.

## Reads

[the contract](../../02_contract/mytake-contract-2026-12-29.md), [the build reference](reference-2026-12-29.md), this sheet, `src/index.ts`, `src/http.ts`, `src/access.ts`, `src/auth.ts`, `src/limits.ts`, `src/sources.ts`, `src/fetch-page.ts`, `public/intake.js`, `public/drafts.js`, `public/app.js` and `public/sw.js`.

## Steps

1. Create `migrations/0003_pages.sql`:

```sql
CREATE TABLE pages (
  slug TEXT PRIMARY KEY,
  source_id TEXT NOT NULL REFERENCES sources(id),
  user_id TEXT,
  delete_key_hash TEXT NOT NULL,
  language TEXT NOT NULL CHECK (language IN ('en','es')),
  source_title TEXT NOT NULL,
  summary TEXT NOT NULL,
  hook TEXT NOT NULL DEFAULT '',
  take TEXT NOT NULL,
  question TEXT NOT NULL DEFAULT '',
  alt TEXT NOT NULL DEFAULT '',
  blocks TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('live','down')),
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
CREATE TABLE media (
  id TEXT PRIMARY KEY,
  page_slug TEXT REFERENCES pages(slug),
  kind TEXT NOT NULL CHECK (kind IN ('picture','preview','loop')),
  content_type TEXT NOT NULL,
  bytes INTEGER NOT NULL,
  created_at INTEGER NOT NULL
);
CREATE TABLE reports (
  id TEXT PRIMARY KEY,
  page_slug TEXT NOT NULL REFERENCES pages(slug),
  reason TEXT NOT NULL CHECK (reason IN ('copyright','wrong','abuse','other')),
  note TEXT NOT NULL DEFAULT '',
  created_at INTEGER NOT NULL,
  handled_at INTEGER
);
```

2. Write tests first. `public/summary.js`: `copiedRun(summary, description, size)` returns the first run of `size` words in a row found in both, or null. Ignore case and punctuation. Use 12. The person types the summary. Warn, and let them change it.
3. `POST /api/media?kind=picture|preview|loop` takes the raw file. Check type by first bytes: PNG, JPEG, WebP for pictures (5 MiB), JPEG under 600,000 bytes for preview, MP4 for loop (20 MiB). Store in `BUCKET` under the media id. Return `{id, url}`. `GET /media/:id` serves it with its type and `X-Content-Type-Options: nosniff`, only if its page is live or the caller is owner. Support one byte range with 206.
4. `POST /api/pages` takes `{source_id, language, source_title, summary, hook, take, question, alt, media, confirm}`. `confirm` must be true. Check all [limits](reference-2026-12-29.md#limits) again on the server. `media` is a list of media ids that are not yet on a page. Set their `page_slug`. `user_id` is the signed-in buyer, else null. The slug is 10 characters from `abcdefghjkmnpqrstuvwxyz23456789`. Return `{slug, url, delete_key}`. Store only the key's hash. The page script keeps the key with the draft in IndexedDB.
5. `blocks` is a JSON list of `{id, hidden}` with ids `media`, `summary`, `source`, `take`, `question`. Default order as written. `source` can never be hidden or removed.
6. `PUT /api/pages/:slug` (`page_edit`) changes summary, hook, take, question, alt, `source_title` and `blocks`. The owner may edit any page. Anyone else only a page with their own `user_id`. The original link never changes.
7. `GET /p/:slug`: `renderPage(page, media, source, site)` in `src/page-html.ts`, escaping every value with `escapeHtml`. It shows the summary, the original title, site name and link, the take, the picture or loop (`controls muted playsinline loop`), the thumbnail only when `show_thumbnail` is 1 with "Picture: SITE", a "Make your own take" link to `/?from=SLUG`, a report form and preview tags `og:title`, `og:description`, `og:url`, `og:image` (the preview media), `twitter:card`.
8. Headers: `Content-Security-Policy: default-src 'none'; img-src 'self'; media-src 'self'; style-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'`, `nosniff`, `Referrer-Policy: same-origin`. While `indexable` is false add `X-Robots-Tag: noindex` and the robots meta tag.
9. `GET /p/:slug/thumbnail` answers 404 unless the page is live and `show_thumbnail` is 1. Then it reuses the step 02 safe fetch. `GET /api/pages/:slug/source` returns `{url, title}`. `app.js` uses it for `?from=`, then `parseShared` and `checkUrl` as usual.
10. `DELETE /api/pages/:slug` with header `X-Delete-Key` or an owner session removes its files from `BUCKET`, its media rows, and sets `status` to `down`. `POST /api/pages/:slug/takedown` only sets `down`. A down page answers 410.
11. `POST /api/pages/:slug/reports` reads a normal form (`reason`, `note`), counts 5 per hour per caller and returns a thank-you page. `GET /api/reports` and `GET /api/pages` are for the owner.
12. `public/publish.js`: `pageData(draft, source)` gives the fields that both the preview and the publish request use. It uploads media, asks "This page will be public. Publish?", publishes, then puts the page address in the message only when `public_origin` is not empty. Otherwise keep the article link and say "This page is only on your computer". It also exports `deletePage(fetcher, slug, deleteKey)`, which sends `DELETE /api/pages/SLUG` with header `X-Delete-Key`. A published draft on the phone shows a "Delete my page" button that asks first, calls it, and removes the stored key only on 204.
13. `public/plus/editor.js`: move blocks up and down, hide `media` and `question`, edit the shown source title, save, and list your pages with Take down.
14. Preview before publishing. A **Preview page** button shows the page as it will look (blocks in order: media, summary, source, take, question) from the draft on the phone, with `textContent`. Preview sends no request, publishes nothing and counts nothing. The publish question comes after it.
15. Page address on the picture and reel. The owner's domain is AIQueue.net and it is set in `config/site.json` as `public_origin` (step 10). After the page exists, and only when `public_origin` is not empty, render the pictures and the reel again with the short page address (host and path, no `https://`) on the image and on the last reel frame. `shortAddress(url)` in `public/cards.js` returns it. Share or save these new files.
16. Beside the result show the address with a **Copy address** button that copies the full page address in one tap.

### Stop if

- A page would need an inline script or an outside file.
- The publisher's picture would have to be saved.

## Writes

- The code under [Code goes here](#code-goes-here).
- `D/04_execute/receipts/step-08.md` in the [receipt format](reference-2026-12-29.md#receipt-format). Add: one refusal and the page headers from `curl -I`.
- `D/STATUS.md`: this step's row and the Now table. Never a line under Decisions.
- Commit message: `MyTake step 08: pages, reports and editor`

## Code goes here

Change only these files. A file the step needs that is not listed means STOP.

`D/04_execute/mytake/migrations/0003_pages.sql`, `D/04_execute/mytake/src/media.ts`, `D/04_execute/mytake/src/pages.ts`, `D/04_execute/mytake/src/page-html.ts`, `D/04_execute/mytake/src/reports.ts`, `D/04_execute/mytake/src/index.ts`, `D/04_execute/mytake/public/summary.js`, `D/04_execute/mytake/public/publish.js`, `D/04_execute/mytake/public/drafts.js`, `D/04_execute/mytake/public/cards.js`, `D/04_execute/mytake/public/motion.js`, `D/04_execute/mytake/public/plus/editor.js`, `D/04_execute/mytake/public/page.css`, `D/04_execute/mytake/public/index.html`, `D/04_execute/mytake/public/app.js`, `D/04_execute/mytake/public/strings.js`, `D/04_execute/mytake/public/sw.js`, `D/04_execute/mytake/test/free/summary.test.js`, `D/04_execute/mytake/test/free/publish.test.js`, `D/04_execute/mytake/test/free/cards.test.js`, `D/04_execute/mytake/test/free/motion.test.js`, `D/04_execute/mytake/test/server/media.test.js`, `D/04_execute/mytake/test/server/pages.test.js`, `D/04_execute/mytake/test/server/reports.test.js`.

## Done when

- S08-T1: publish then `GET /p/:slug` shows the take, the original link once in the source block and `noindex`.
- S08-T2: a take of `<script>alert(1)</script>` appears as text (refusal of markup).
- S08-T3: publish without `confirm`, without a summary or with 601 characters returns 400 (refusal).
- S08-T4: no session gets 403 on publish while `alpha_only` is true (refusal).
- S08-T5: a wrong delete key gets 403, and the right key gives 410 afterwards (refusal).
- S08-T6: hiding `source` returns 400 (refusal).
- S08-T7: a text file sent as `image/png` gets 415 (refusal).
- S08-T8: 12 copied words are found and 11 are not.
- S08-T9: the sixth report in an hour gets 429.
- S08-T10: `GET /p/:slug/thumbnail` is 404 when `show_thumbnail` is 0 or the page is down (refusal).
- S08-T11: in `test/free/publish.test.js`, `deletePage` with a fake fetch sends `DELETE` to the page with `X-Delete-Key`.
- S08-T12, in `test/free/publish.test.js`: the preview is built with no request and no publish call (refusal).
- S08-T13, in `test/free/cards.test.js` and `test/free/motion.test.js`: `shortAddress("https://aiqueue.net/p/abcdefghjk")` is `aiqueue.net/p/abcdefghjk`, and it is drawn on the picture and in the last reel segment.
- S08-T14: with an empty `public_origin` no page address is drawn (refusal).
- S08-T15, in `test/free/publish.test.js` and `test/server/pages.test.js`: the preview and the publish request come from `pageData(draft, source)`, and the published page shows each of its fields.
- S08-T16, in `test/server/pages.test.js`: a `PUT` that also sends `url` or `source_id` leaves the page's original link unchanged (refusal).

**Allowed case:** a published page shows the take and the original link once (S08-T1).

**Refusal case:** a wrong delete key gets 403 (S08-T5).

**Commands:** in `D/04_execute/mytake/`, `npm test` and `npm run check` pass, and the receipt shows their real output.

**Check by hand on phone or desktop:** Run `npm run migrate`. Publish with picture and loop. Open the page on desktop and phone. Tap "Make your own take". Report it, then take it down and reload.

## Your decision

Only Luisfe does these:

At the end: check by hand. Nothing is public yet. The page lives on this computer and the tailnet.

Then, after the pull request and its independent review, Luisfe answers `approve`, `revise` or `hold`. Merging approves this one step only. It moves no Builder stage. The answer is recorded under Decisions on the [status page](../../../STATUS.md).
