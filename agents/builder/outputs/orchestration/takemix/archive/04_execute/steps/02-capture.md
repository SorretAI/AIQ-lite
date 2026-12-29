# Step 02 · Article capture

*`D` is `agents/builder/outputs/orchestration/takemix`. Commands and short file names on this sheet are relative to the app folder, [`D/04_execute/mytake/`](../../../04_execute/mytake/AGENTS.md). Test IDs keep their earlier `S` prefix.*

**Goal.** Paste a link and let the server safely read the title, site name, description and thumbnail (small preview picture).

**You will be able to:** Sign in, paste a real article link and see its title and picture with credit.

## Reads

[the contract](../../02_contract/mytake-contract-2026-12-29.md), [the build reference](reference-2026-12-29.md), this sheet, `src/index.ts`, `src/http.ts`, `src/access.ts`, `src/limits.ts`, `src/bindings.d.ts`, `vitest.config.ts`, `config/site.json`, the pages in `public/` (step 01), `test/fixtures/`, `src/auth.ts`, `scripts/owner-key.mjs` and its test.

## Steps

### Fix first: small changes to step 01

Do these before step 1. Write tests S02-T10 to T17 first; each must fail before its change, except T11. When they pass, set the rows B002 to B007 of `D/07_debug/bugs.md` to `fixed, awaiting merge`.

F1. `src/limits.ts`: `hit` adds one and reads the new count in one SQL statement (`INSERT ... ON CONFLICT(key) DO UPDATE ... RETURNING count`), starting a new window when the old one has passed. It returns false when the new count is above `max`.
F2. `src/auth.ts`: `login` calls `hit` before it compares the key and answers 429 when it returns false. After a right key it takes that one attempt back with a single `UPDATE`. This replaces step 8 of the step 01 sheet. The tests of step 01 stay as they are.
F3. `public/style.css`: every input, button, select and textarea has text of at least 16px and is at least 44px high.
F4. `src/limits.ts`: `callerKey` ignores the `CF-Connecting-IP` header, because a caller can make it up. Every caller counts as `local` until [step 10](10-online.md) turns the header on. This replaces that part of step 6 of the step 01 sheet.
F5. `public/app.js`: after a sign in, focus moves to the sign-out button. After a sign out, it moves to the key box. Loading the page moves no focus.
F6. `src/auth.ts`: `currentUser` treats every session that is not `owner` as signed out. Remove the unused `buyer` branch; it returns in milestone 3.
F7. `src/index.ts`: an unexpected error answers 500 `{"error":"failed"}`, with no detail.
F8. `scripts/owner-key.mjs`: run the app folder's `node_modules/.bin/wrangler`, never `npx`, which can download a package. Export `wranglerPath()`. A missing file exits 1 and says to run `npm ci`. This replaces `npx` in step 10 of the step 01 sheet.

### Article capture

1. Create `migrations/0002_sources.sql`:

```sql
CREATE TABLE sources (
  id TEXT PRIMARY KEY,
  url TEXT NOT NULL,
  final_url TEXT NOT NULL,
  title TEXT NOT NULL DEFAULT '',
  site_name TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  thumbnail_url TEXT,
  show_thumbnail INTEGER NOT NULL DEFAULT 0,
  fetched INTEGER NOT NULL,
  created_at INTEGER NOT NULL
);
```

2. Write tests, then `public/intake.js`: `checkUrl(text)` returns `{ok, reason, warning, host}` and `parseShared({title, text, url})` returns `{links, leftovers, title}`. The browser and the Worker both use this file.
3. `checkUrl` rules: 1 to 2,048 code points, `http` or `https`, no user name or password. Check `new URL(text).hostname` with any trailing dot removed, because it turns decimal, hex and short IPv4 forms into dotted form. Refuse IPv4 `0/8`, `10/8`, `100.64/10`, `127/8`, `169.254/16`, `172.16/12`, `192.0.0/24`, `192.0.2/24`, `192.168/16`, `198.18/15`, `198.51.100/24`, `203.0.113/24` and `224/3`. IPv6 keeps brackets: allow only `2000::/3` and refuse `2001:db8::/32` and `2002::/16`. Refuse single-word names and names ending in `localhost`, `local`, `internal`, `home.arpa`, `test`, `invalid` or `example` (`example.org` is allowed). Keep the typed text, not `URL.href`. Warn when a query key contains `token`, `sig`, `signature`, `key`, `auth`, `session` or `password`, or starts with `x-amz-`, ignoring case.
4. `parseShared`: the link is often inside `text`. Strip trailing punctuation, keep paired brackets, remove repeats.
5. `src/resolve.ts`: `isPrivateAddress(ip)` and `resolvePublic(host, fetcher)`. It asks `https://cloudflare-dns.com/dns-query?name=HOST&type=A` and `type=AAAA` with header `accept: application/dns-json`. Answer types 1 and 28 are addresses. Refuse when there is none or any is private. A Worker can't see which address `fetch` then uses, so this is a guard and not a proof. Write that in the file.
6. `src/fetch-page.ts`: `safeFetch(url, {fetcher, resolver, kind, maxBytes})`. Use `redirect: "manual"`, at most 3 redirects, and run `checkUrl` and `resolvePublic` again for every hop. One `AbortSignal.timeout(5000)` covers all hops. Send only `User-Agent: MyTake-preview/1` and `Accept`. Never forward cookies or any header of the person. For pages accept only `text/html` or `application/xhtml+xml` and stop reading after 1 MiB. For images accept PNG, JPEG, WebP or GIF, checked by header and by first bytes, and refuse above 5 MiB.
7. `src/meta.ts`: `readMeta(bytes, baseUrl)` returns `{title, siteName, description, imageUrl}` with `HTMLRewriter`. Title is `og:title`, else `<title>`. Site is `og:site_name`, else the host without `www.`. `HTMLRewriter` leaves `&amp;` and friends as they are, so add `decodeEntities` for `&amp; &lt; &gt; &quot; &#39;` and numbers. Cut title to 200 code points and description to 1,000. Read text as UTF-8.
8. The fixture door: only when `env.FIXTURE_ORIGIN` is set, the request host is `localhost` or `127.0.0.1`, and the link's origin equals it, skip the address checks. Add `FIXTURE_ORIGIN?: string` to `Env` in `src/bindings.d.ts`. Tests set it in `vitest.config.ts` under `miniflare.bindings`, which wins over any local file.
9. `src/sources.ts` and routes: `GET /api/config` returns name, language, platforms, public_origin and alpha_only. `POST /api/sources` with `{"url"}` needs `capture`, counts 30 per hour and returns `{id, url, title, site_name, description, thumbnail_url, fetched}`. A refused address gives 400 `address_refused` and stores nothing. Any other fetch failure still stores the source with `fetched` false and empty title, so the person types it. `thumbnail_url` in the answer is `/api/sources/ID/thumbnail` or null. `GET /api/sources/:id` returns the same. `GET /api/sources/:id/thumbnail` fetches the original picture again with `safeFetch` and streams it unchanged with `Cache-Control: private, max-age=300`. `POST /api/sources/:id/thumbnail-choice` with `{"show"}` is for the owner.
10. Page: the Read button always sends the typed link to the server and shows the server's answer. The page-side `checkUrl` may show a warning but never blocks the request. The page has a link box with a Read button, a preview card (title field that can be typed, site name, link, thumbnail with "Picture: SITE", and a "Show this picture on my page" box). The thumbnail appears only in an `img`. Never draw it on a canvas or save it.

### Stop if

- A test would reach the real internet.
- A safety rule would have to be loosened to make a real site work.

## Writes

- The code under [Code goes here](#code-goes-here).
- `D/04_execute/receipts/step-02.md` in the [receipt format](reference-2026-12-29.md#receipt-format). Add: the refusal shown, and the sentence "The address guard cannot see which address the Worker connects to."
- `D/07_debug/bugs.md`: the rows of B002 to B007.
- `D/STATUS.md`: this step's row and the Now table. Never a line under Decisions.
- Commit message: `MyTake step 02: safe article capture`

## Code goes here

Change only these files. A file the step needs that is not listed means STOP.

`D/04_execute/mytake/migrations/0002_sources.sql`, `D/04_execute/mytake/public/intake.js`, `D/04_execute/mytake/src/resolve.ts`, `D/04_execute/mytake/src/fetch-page.ts`, `D/04_execute/mytake/src/meta.ts`, `D/04_execute/mytake/src/sources.ts`, `D/04_execute/mytake/src/index.ts`, `D/04_execute/mytake/src/bindings.d.ts`, `D/04_execute/mytake/vitest.config.ts`, `D/04_execute/mytake/public/index.html`, `D/04_execute/mytake/public/app.js`, `D/04_execute/mytake/public/strings.js`, `D/04_execute/mytake/public/style.css`, `D/04_execute/mytake/test/free/intake.test.js`, `D/04_execute/mytake/test/server/resolve.test.js`, `D/04_execute/mytake/test/server/fetch-page.test.js`, `D/04_execute/mytake/test/server/sources.test.js`. For the fixes: `D/04_execute/mytake/scripts/owner-key.mjs`, `D/04_execute/mytake/scripts/owner-key.test.mjs`, `D/04_execute/mytake/scripts/app.test.mjs`, `D/04_execute/mytake/src/auth.ts`, `D/04_execute/mytake/src/limits.ts`, `D/04_execute/mytake/test/server/auth.test.js`, `D/04_execute/mytake/test/free/style.test.js`, `D/04_execute/mytake/public/style.css` and `D/07_debug/bugs.md`.

## Done when

- S02-T1: fixture article (fake fetcher) gives title with a real `&`, site "Example News" and an image address.
- S02-T2: `plain.html` gives the `<title>` and the host as site name.
- S02-T3: `http://192.168.1.5/story`, `http://2130706433/`, `http://[::1]/` and `http://user:pw@example.org/` are refused (refusal).
- S02-T4: a public link that redirects to `127.0.0.1`, or four redirects, is refused (refusal).
- S02-T5: a name that resolves to `10.0.0.1` is refused (refusal).
- S02-T6: a PDF type for a page, or a 6 MiB picture, is refused (refusal).
- S02-T7: a server that answers late gives `fetched` false, and no request carries a cookie.
- S02-T8: `free` gets 403 on `POST /api/sources` while `alpha_only` is true.
- S02-T9: `FIXTURE_ORIGIN` has no effect on a request for another host (refusal).
- S02-T10, in `test/server/auth.test.js`: 30 wrong keys sent at the same time get exactly five 401 and twenty-five 429 (refusal, B002).
- S02-T11: six sign-ins with the right key in a row all return 200.
- S02-T12, in `test/free/style.test.js`: `style.css` gives controls `font-size` of at least 16px and `min-height` of at least 44px (B003).
- S02-T13, in `test/server/auth.test.js`: after five wrong keys, a sixth with a new made-up `CF-Connecting-IP` header gets 429 (refusal).
- S02-T14, in `test/server/auth.test.js`: a stored `buyer` session reads as `free` and not signed in (refusal).
- S02-T15, in `test/server/auth.test.js`: with a database that throws, `POST /api/login` answers 500 and exactly `{"error":"failed"}` (refusal).
- S02-T16, in `scripts/app.test.mjs`: run `public/app.js` with `node:vm` and a fake page that answers any id. Focus moves to the sign-out button after sign in and to the key box after sign out, and not on load.
- S02-T17, in `scripts/owner-key.test.mjs`: `wranglerPath()` is the app folder's `node_modules/.bin/wrangler`, and the script never says `npx`. `wrangler` is not run.

**Allowed case:** the fixture article gives its title and site name (S02-T1).

**Refusal case:** a home network address is refused and nothing is stored (S02-T3).

**Commands:** in `D/04_execute/mytake/`, `npm test` and `npm run check` pass, and the receipt shows their real output.

**Check by hand on phone or desktop:** Desktop: run `npm run migrate`, `npm run dev`, sign in, paste one real link. Paste `http://192.168.1.5/story` and see that the typed text stays with a refusal. In a second terminal `npm run fixtures`, then try `http://127.0.0.1:8788/article.html`.

## Your decision

Only Luisfe does these:

At the end: one real link to try. To try the local fixtures, Luisfe adds the line `FIXTURE_ORIGIN=http://127.0.0.1:8788` to their own `.dev.vars` file.

Then, after the pull request and its independent review, Luisfe answers `approve`, `revise` or `hold`. Merging approves this one step only. It moves no Builder stage. The answer is recorded under Decisions on the [status page](../../../STATUS.md).
