# Step 04 · Phone

*`D` is `agents/builder/outputs/orchestration/takemix`. Commands and short file names on this sheet are relative to the app folder, [`D/04_execute/mytake/`](../../../04_execute/mytake/AGENTS.md). Test IDs keep their earlier `S` prefix.*

**Goal.** Install the app on the phone, share a link into it, keep it working offline and reach the computer over Tailscale.

**You will be able to:** Open MyTake on your Android phone and send an article to it from the share menu.

## Reads

[the contract](../../02_contract/mytake-contract-2026-12-29.md), [the build reference](reference-2026-12-29.md), this sheet, `src/index.ts`, `public/intake.js`, `public/app.js`, `public/index.html`, `public/_headers` and the list of files under `public/`.

## Steps

1. Write the tests first.
2. `public/share.js`: `shareDraft(nav, {text, files})` returns `shared`, `canceled`, `unsupported` or `failed`. Call `navigator.share` straight from the tap, with no `await` before it. `AbortError` means canceled. Success reads "Shared to an app (delivery unknown)", never "sent". Add a Share button next to Copy message.
3. `public/intake.js`: add `readShareRequest(request)`, returning parsed fields or a refusal. Limits: 32 KiB per request and 8,192 code points in all. Check the size after reading the body. Use `getAll` to catch repeated keys. Refuse unknown fields, files and invalid text.
4. `public/sw.js` is a module, registered with `navigator.serviceWorker.register('./sw.js', {type:'module'})`. It has `const CACHE_VERSION = 1` and a `PRECACHE` list of every file under `public/` except `plus/`, `_headers` and `sw.js`. Write `PRECACHE` as a plain list of strings in `sw.js`. Tests read `sw.js` as text and never import it. Cache names start with `mytake-`. On update delete only old `mytake-` caches. Never touch IndexedDB.
5. Fetch rules live in `public/sw-route.js` as `routeFor(path, method)`, which `sw.js` imports and tests can call. Answer a page load of path `/` from the cached `index.html`, ignoring the query. Never answer `/p/`, `/api/`, `/media/` or `/offers` from the cache and never cache them. Files under `/plus/` are cached only after a successful load.
6. Share target: the worker handles `POST ./share`, keeps the fields in memory only, answers `Response.redirect('./?shared=1', 303)` and hands the fields to the page by message. Never put them in Cache, IndexedDB, the address or `console`. If they are lost, ask the person to paste. A new share asks before replacing unsaved text, also after the reload.
7. Add to the manifest, only after S04-T1 and S04-T2 pass: `"share_target": {"action": "./share", "method": "POST", "enctype": "multipart/form-data", "params": {"title": "title", "text": "text", "url": "url"}}`. Also set name, short name, `start_url` `./`, `display` `standalone` and both icons.
8. In the Worker, `POST /share` reads nothing and answers 303 to `/?shared=lost`, or 413 when `Content-Length` is over 32 KiB. The page then asks the person to paste.
9. Make both icons with a script run from standard input with `node --input-type=module`, using only `node:zlib` and `node:fs`. Create no script file. Commit the PNG files.
10. From now on every change under `public/` raises `CACHE_VERSION`.
11. Add a short in-app help page, `public/help.html`, linked from the main page. It covers installation and troubleshooting in English and Spanish, one short entry for each install step: open the address, sign in, install, share into MyTake. Each entry says what to do when it fails. When MyTake is missing from the share menu, the recovery is copy and paste.
12. The words live in `public/strings.js`, with the same keys in both languages. `public/help.js` shows them with `textContent`. No inline script. Add both help files to `PRECACHE`.

### Stop if

- Phone testing would need the app to be public on the internet. Do not use Tailscale Funnel.
- A shared text would have to appear in an address or log.

## Writes

- The code under [Code goes here](#code-goes-here).
- `D/04_execute/receipts/step-04.md` in the [receipt format](reference-2026-12-29.md#receipt-format). Add: what Chrome on the phone offered (install or shortcut), and whether the share menu lists MyTake. Do not write the device or tailnet name.
- `D/STATUS.md`: this step's row and the Now table. Never a line under Decisions.
- Commit message: `MyTake step 04: installable app, share target and offline`

## Code goes here

Change only these files. A file the step needs that is not listed means STOP.

`D/04_execute/mytake/public/sw.js`, `D/04_execute/mytake/public/sw-route.js`, `D/04_execute/mytake/public/manifest.webmanifest`, `D/04_execute/mytake/public/icons/icon-192.png`, `D/04_execute/mytake/public/icons/icon-512.png`, `D/04_execute/mytake/public/help.html`, `D/04_execute/mytake/public/help.js`, `D/04_execute/mytake/public/share.js`, `D/04_execute/mytake/public/intake.js`, `D/04_execute/mytake/public/index.html`, `D/04_execute/mytake/public/app.js`, `D/04_execute/mytake/public/strings.js`, `D/04_execute/mytake/public/_headers`, `D/04_execute/mytake/src/index.ts`, `D/04_execute/mytake/test/free/share.test.js`, `D/04_execute/mytake/test/free/sharetarget.test.js`, `D/04_execute/mytake/test/free/offline.test.js`, `D/04_execute/mytake/test/free/help.test.js`.

## Done when

- S04-T1: a share with the link inside `text` returns one link.
- S04-T2: a repeated field, an unknown field, a file or a 40 KiB body is refused (refusal).
- S04-T3: a canceled share returns `canceled`, never `shared` (refusal).
- S04-T4: every file under `public/` that must be precached is in `PRECACHE`, and every entry exists. Use `import.meta.glob` to list them.
- S04-T5: outside `public/vendor/`, no `src`, `href`, CSS `url(`, `import` or `fetch` points to an outside `http` address (refusal).
- S04-T6: the worker's route function never answers `/p/abc` or `/api/me` from the cache.
- S04-T7, in `test/free/help.test.js`: every help key in `strings.js` has text in English and in Spanish, and a missing one fails (refusal).
- S04-T8: the help page has an entry for each install step, the share entry names copy and paste, and both help files are in `PRECACHE`.
- S04-T9, in `test/free/sharetarget.test.js`: the manifest, read as text, has the `share_target` of step 7, `start_url` `./`, `display` `standalone` and two icons that exist, and `index.html` links the manifest.

**Allowed case:** a shared text with a link inside gives one link (S04-T1).

**Refusal case:** a repeated or unknown field, a file or an oversized body is refused (S04-T2).

**Commands:** in `D/04_execute/mytake/`, `npm test` and `npm run check` pass, and the receipt shows their real output.

**Check by hand on phone or desktop:** Do the steps under [Your decision](#your-decision). Then: share an article from Chrome into MyTake, turn on airplane mode and reopen the app, check that the draft is there. Stop `npm run dev` and confirm the app still opens. If MyTake is not in the share menu, paste instead and record it.

## Your decision

Only Luisfe does these:

At the end, on the computer and phone, both signed in to the same Tailscale account:

1. In the Tailscale admin page, under DNS, turn on MagicDNS and HTTPS certificates.
2. Start `npm run dev`, then run `tailscale serve --bg 8787` and `tailscale serve status`.
3. On the phone open the shown `https://YOUR-DEVICE.YOUR-TAILNET.ts.net` address in Chrome, sign in, and choose Install app (or Add to Home screen).
4. When done: `tailscale serve reset`.

Whether Android fully installs an app from this address is not confirmed. Write down what Chrome shows.

Then, after the pull request and its independent review, Luisfe answers `approve`, `revise` or `hold`. Merging approves this one step only. It moves no Builder stage. The answer is recorded under Decisions on the [status page](../../../STATUS.md).
