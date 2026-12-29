# Step 02 · Share in and small fixes

*`D` is `agents/builder/outputs/orchestration/takemix`. Commands and short file names on this sheet are relative to the app folder, [`D/04_execute/mytake/`](../mytake/AGENTS.md).*

**Goal.** Fix the six known faults of sign-in, then make MyTake installable, put it in the phone's share list and show exactly what the phone sends.

**You will be able to:** Tap Share on a story, pick MyTake and see the raw title, text and link that arrived.

## Reads

[the contract](../../02_contract/mytake-contract.md), [the build reference](reference.md), this sheet, everything in `src/`, `public/`, `test/` and `scripts/`, `package.json`, `wrangler.jsonc` and `vitest.config.ts`.

## Steps

Do the parts in order. In each part write its tests first and see them fail, then write the code. Part A must pass before Part B.

### Part A: fix B002 to B007

A1. `src/limits.ts`: `hit` adds one and reads the new count in **one** SQL statement: `INSERT ... ON CONFLICT(key) DO UPDATE SET ... RETURNING count`. The same statement starts a new window with count 1 when the old window has passed. `hit` returns false when the new count is above `max`. Remove `peek`. Add `takeBack(db, key)`: one `UPDATE` that lowers the count by one, never below 0.
A2. `src/auth.ts`: `login` reads the body, then calls `hit`, and answers 429 `too_many_tries` when it is false, before it compares the key. After a right key it calls `takeBack`. The existing tests stay unchanged.
A3. `src/limits.ts`: `callerKey` takes no notice of any header. Every caller counts as `local`. Write in a comment why: online the header is checked first (Part D).
A4. `src/auth.ts`: `currentUser` treats every session whose kind is not `owner` as signed out. Remove the `buyer` branch. The migration stays as it is.
A5. `src/index.ts`: an unexpected error answers 500 `{"error":"failed"}` with no detail.
A6. `public/style.css`: every `input`, `button`, `select`, `textarea` and link that looks like a button has text of at least 16px and `min-height` of at least 44px. Give focus a clearly visible outline. Text and controls fit at 320 px width without sideways scrolling.
A7. `public/app.js`: after a sign-in, focus moves to the heading of the part that appears. After a sign-out, it moves to the key box. Loading the page moves no focus.
A8. `scripts/owner-key.mjs`: run `node_modules/.bin/wrangler` of the app folder, found from the script's own address, never `npx`. Export `wranglerPath()`. If the file is missing, exit 1 and say to run `npm ci`.

### Part B: an app the phone can install

B1. `public/manifest.webmanifest`: `id` `/`, `name` and `short_name` "MyTake", `start_url` `/`, `scope` `/`, `display` `standalone`, colors that fit `style.css`, and the two icons that already exist, `/icons/icon-192.png` and `/icons/icon-512.png`, each with `purpose` `any maskable`. Do not make or change the icons.
B2. The share target in the manifest:

```json
"share_target": {"action": "/share", "method": "POST", "enctype": "multipart/form-data",
  "params": {"title": "title", "text": "text", "url": "url"}}
```

B3. `public/index.html`: link the manifest and an icon, add `theme-color`, and `<meta name="robots" content="noindex">`. `public/_headers`: add `X-Robots-Tag: noindex` to the existing block. Keep the content security policy as it is.
B4. `public/sw-route.js`, a module: `routeFor(method, path)` returns `share` for `POST /share`; `shell` for a `GET` of a path in `SHELL`; `pass` for everything else, always for `/api/`, `/plus/`, `/p/` and `/media/`. It exports `SHELL`, a plain list of addresses: `/`, `/help` and every other file under `public/` except `plus/`, `_headers` and `sw.js`. Use `/` and `/help`, not `/index.html` and `/help.html`: Cloudflare redirects those, and a stored redirect breaks page loads.
B5. `public/sw.js`, a module worker with `const CACHE_VERSION = 1` and one cache named `mytake-` plus the version. Install stores `SHELL` with `{cache: "reload"}` and calls `skipWaiting`. Activate deletes only older `mytake-` caches and calls `clients.claim`. `shell`: try the network first; if it fails, answer from the cache, ignoring the query. `pass`: do not answer at all. Every later change under `public/` raises `CACHE_VERSION`.
B6. `public/app.js` registers it with `navigator.serviceWorker.register("/sw.js", {type: "module"})` when the browser has it. A failure shows nothing and breaks nothing.

### Part C: receive a share and show it

C1. `public/intake.js`, a module: `readShare(request)` returns `{ok: true, item: {title, text, url}}` or `{ok: false, code}`. Read the whole body first; above 32 KiB is `too_large`. Codes: `has_file` for any file, `repeated` for a field sent twice, `unknown_field`, `too_long` when the three together have more than 8,192 code points or `url` more than 2,048, `bad_share` when it cannot be read, `empty` when all three are missing or blank. A missing field becomes `""`. Never trim or change what arrived.
C2. `public/sw.js`, route `share`: call `readShare`, keep the result in one variable in memory, answer `Response.redirect("/?shared=1", 303)`. Never put it in a cache, a database, an address or the console. On a message `{type: "take-share"}` with a port, answer with the result once and forget it.
C3. `src/index.ts`: `POST /share` is answered **before** the origin check, because a share from another app may have no matching origin. It reads nothing, stores nothing and answers 303 to `/?shared=lost`. This only happens when the phone's worker is not ready yet.
C4. `public/app.js`, on load: with `?shared=1`, clean the address with `history.replaceState`, ask the active worker for the share and wait at most 3 seconds. No answer counts as lost. With `?shared=lost`, clean the address and say that the share was lost and can be pasted. Keep a received item in `sessionStorage` under `mytake-shared`, so that signing in and a reload do not lose it. Sign-out removes it.
C5. The page, signed in: a part "What your phone sent" with title, text and link, each exactly as it arrived, in an element that keeps line breaks and wraps long words. A blank field reads "(empty)". A refused share shows why, in words. Buttons: "Copy what arrived" (copies the three fields as JSON and says so) and "Clear". Then a labelled paste box, "Paste a link or text", with the button "Use this", which puts the pasted text into the same view as `text`. With nothing shared yet, say so and show the paste box.
C6. The page, signed out, with an item waiting: say "Sign in to see what you shared." Do not show the item.
C7. Everything from outside is shown with `textContent`. Nothing about the item is sent to the server in this step.

### Part D: check the caller's address online

D1. `src/index.ts`: `GET /api/caller-check`, only for level `owner`, else 403 `forbidden`. It answers `{"present": <the CF-Connecting-IP header exists>, "made_up_accepted": <its value is 203.0.113.7>}`. It never returns or stores the address.
D2. The page, signed in: a small part "Checks" with the button "Check caller address". It calls the route with a made-up header `CF-Connecting-IP: 203.0.113.7`. It says "Good: the made-up address was ignored" when `present` is true and `made_up_accepted` is false, or when the request is refused with 403 by something other than MyTake's own JSON; "Not safe: the made-up address was accepted" when it was accepted; else "Not known here". On your own computer the last two are normal. This changes no setting; step 03 decides with the result.

### Part E: help and settings

E1. `public/help.html` and `public/help.js`, linked from the main page: one short entry each for opening the address, signing in, installing, and sharing into MyTake. Each says what to do when it fails. When MyTake is missing from the share list: copy the link and paste it. English and Spanish.
E2. All words are in `public/strings.js`, with the same keys in both languages. No inline script or style. Spanish text is natural, not word for word.
E3. `wrangler.jsonc`: remove the `r2_buckets` line. File storage returns with the step that first needs it, so that going online needs no paid account feature. Add `"workers_dev": true`. Write no account or database id.

### Stop if

- A test would reach the internet.
- A shared text would have to appear in an address, a log or a store other than `sessionStorage`.
- An existing test would have to change.

## Writes

- The code under [Code goes here](#code-goes-here).
- `D/04_execute/receipts/step-02.md` in the [receipt format](reference.md#receipt-format). Add for each of B002 to B007 the test that failed before and passes now. Add: "Not tested here: a real phone, installing, anything online."
- `D/07_debug/bugs.md`: set the rows B002 to B007 to `fixed, awaiting merge (step 02, <test>)`. Change nothing else there.

## Code goes here

Change only these files. A file the step needs that is not listed means STOP.

- `src/index.ts`, `src/auth.ts`, `src/limits.ts`, `wrangler.jsonc`
- `public/index.html`, `public/app.js`, `public/strings.js`, `public/style.css`, `public/_headers`, `public/manifest.webmanifest`, `public/sw.js`, `public/sw-route.js`, `public/intake.js`, `public/help.html`, `public/help.js`
- `scripts/owner-key.mjs`, `scripts/owner-key.test.mjs` (add only), `scripts/app.test.mjs`, `scripts/public.test.mjs`
- `test/server/auth.test.js` (add only), `test/server/share.test.js`, `test/free/intake.test.js`, `test/free/sw-route.test.js`

Tests in `test/` run inside Cloudflare's test worker and cannot read files. Tests that read files as text are Node tests in `scripts/`.

## Done when

| Test | File | Expected |
|---|---|---|
| S02-T1 | `test/server/auth.test.js` | 30 wrong keys at the same time: exactly five 401 and twenty-five 429 (B002) |
| S02-T2 | same | Six right sign-ins in a row all give 200; the count is not left higher |
| S02-T3 | same | After five wrong keys, a sixth with a new made-up `CF-Connecting-IP` gives 429 (B004) |
| S02-T4 | same | A stored `buyer` session reads as `free` and not signed in |
| S02-T5 | same | With a database that throws, login answers 500 and exactly `{"error":"failed"}` (B006) |
| S02-T6 | same | A window that has passed starts again at 1 |
| S02-T7 | `scripts/public.test.mjs` | `style.css` gives controls at least 16px and 44px (B003) |
| S02-T8 | `scripts/app.test.mjs` | `app.js` run with `node:vm` and a fake page: focus after sign-in and sign-out, none on load (B005) |
| S02-T9 | `scripts/owner-key.test.mjs` | `wranglerPath()` ends in `node_modules/.bin/wrangler`; the script never says `npx` (B007). Wrangler is not run |
| S02-T10 | `scripts/public.test.mjs` | The manifest has the share target of B2, `start_url`, `standalone` and two icons that exist with the right size; `index.html` links it |
| S02-T11 | same | `SHELL` lists every file it must and none that is missing, never `/index.html` or `/help.html` |
| S02-T12 | same | No outside `http` address in any `src`, `href`, `url(`, `import` or `fetch` under `public/`; no inline script; no `innerHTML` |
| S02-T13 | same | Every key in `strings.js` has English and Spanish text, and every `data-string` key exists |
| S02-T14 | `test/free/sw-route.test.js` | `routeFor` gives `share`, `shell` and `pass` as in B4; `/api/me`, `/p/abc`, `/plus/index.json` always `pass` |
| S02-T15 | `test/free/intake.test.js` | A share with the link inside `text` comes back unchanged, with blank and missing fields as `""` |
| S02-T16 | same | File, repeated field, unknown field, 40 KiB body, too many characters, blank share and unreadable body give their codes |
| S02-T17 | `test/server/share.test.js` | `POST /share` with no origin or another origin gives 303 to `/?shared=lost`; other `POST`s still give 403 |
| S02-T18 | same | `/api/caller-check` gives 403 when signed out; the owner gets the two answers and never an address |
| S02-T19 | `scripts/app.test.mjs` | A shared text with `<img onerror>` is shown as text; signed out, the item is not shown; after sign-in it is |
| S02-T20 | same | No answer from the worker, or `?shared=lost`: the lost message and the paste box; the address is cleaned |

**Allowed case:** a share with a link inside its text is shown unchanged (S02-T15, T19).

**Refusal case:** a share with a file is refused and the reason shown (S02-T16).

**Commands:** `npm test` and `npm run check` pass, and the receipt shows their real output.

**Check by hand:** what Luisfe does below. A pass on the computer is not a phone pass.

## Your decision

After the review, Luisfe answers `approve`, `revise` or `hold`. Merging approves this one step only. The answer is recorded under Decisions on the [status page](../../STATUS.md).

LUISFE, on the computer, in the app folder:

1. `npm ci`, `npm run migrate`, `npm run owner-key -- --local`, `npm run dev`. Open `http://localhost:8787`, sign in, paste something, press "Use this".

LUISFE, to go online, after a yes to it. The address is public, but only your key signs in:

2. `node_modules/.bin/wrangler login`
3. `node_modules/.bin/wrangler d1 create mytake`. If it offers to change `wrangler.jsonc`, say no.
4. `node_modules/.bin/wrangler d1 migrations apply DB --remote`
5. `node_modules/.bin/wrangler deploy`. It prints the address.
6. `npm run owner-key -- --remote`. Save the key in your password manager.

LUISFE, on the phone, in Chrome:

7. Open the address, sign in, press "Check caller address" and note the answer.
8. Menu, then "Install app" or "Add to Home screen". Note which one it offers.
9. Share one item each from the news feed, Chrome, TikTok and Instagram into MyTake. Press "Copy what arrived" each time and keep the four results for the receipt, without anything private.
