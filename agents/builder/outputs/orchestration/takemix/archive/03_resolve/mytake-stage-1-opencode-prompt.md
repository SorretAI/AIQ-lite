---
decision: replaced
---
# MyTake stage 1 · OpenCode prompt

**Replaced on 28 December 2026 by the [build contract](../02_contract/mytake-contract-long-2026-12-28.md). Do not run.** The text is kept as history.

## For Luisfe

- **When to run.** Only after the [stage 1 contract](../02_contract/mytake-stage-1-contract.md) says `decision: approved` on `master`.
- **How.** Open OpenCode in your clone of AIQ-lite. Paste everything below the line. Approve commands one at a time.
- **What you get.** A branch named `opencode/mytake-stage-1` with one commit per slice, tests and a committed receipt. OpenCode opens no pull request and merges nothing. Claude opens the pull request afterwards.
- **How to stop.** Say "stop" or close OpenCode. Committed slices stay on the branch. `master` is not changed.

----- PASTE FROM HERE -----

## TASK

Build stage 1 of MyTake, the free share app, in four slices. The stage 1 contract is the authority. If this prompt and the contract differ, stop and report.

## TIER

T2 build and verification.

## AUTHORITY

You are the one writer. You may write only in `agents/builder/outputs/orchestration/takemix/04_execute/mytake/` and the file `04_execute/stage-1-review.md` beside it. You may list your branch on origin with `git ls-remote`, fetch `origin master`, commit on your branch and push that branch once at the end. Nothing else is allowed.

## INPUT

Below, `D` means `agents/builder/outputs/orchestration/takemix`.

**Gate 0.** Run these first.

1. `git --no-optional-locks status --short` must print nothing. If it prints anything, STOP.
2. If `jj` is colocated here (a `.jj` folder exists), run `jj --ignore-working-copy status` and report it.
3. `git fetch origin master`
4. `git show origin/master:agents/builder/outputs/orchestration/takemix/02_contract/mytake-stage-1-contract.md` must show `decision: approved` at the top. Else STOP. The contract's front matter on `origin/master` is the only approval record. Other pages may still say pending. Do not stop for that. Approval covers all four slices without a pause between them.
5. If `opencode/mytake-stage-1` exists locally or on origin (`git branch -a --list '*opencode/mytake-stage-1'`), STOP and ask. Also run `git ls-remote --heads origin opencode/mytake-stage-1`. Any output means STOP.
6. `git switch -c opencode/mytake-stage-1 origin/master`

This task uses plain git for the branch, commits and push, which Luisfe's approval allows. Run no other `jj` command.

**Load, in this order:** `AGENTS.md`, `agents/builder/AGENTS.md`, `agents/builder/CONTEXT.md`, `D/CONTEXT.md`, `D/02_contract/mytake-stage-1-contract.md`, `D/04_execute/CONTEXT.md`. Read nothing else unless named here. Then repeat back in five lines the goal, allowed paths, forbidden actions, slices and stop points. Then continue.

## RULES

- Write only in the allowed folder and the review file.
- Install no packages. Make no outside requests in code or tools, except the git ls-remote, fetch and push above. Download no fonts or images.
- Open no secrets, `.env*`, `*.secret` or `*.key` files.
- No force push, merge, pull request, work on other branches, hosting, phone or `adb`.
- Don't change the model or provider. Write the model name OpenCode shows in the receipt.
- Use fictional sample content only.
- Show text with `textContent`, never `innerHTML`.
- If a rule and the code conflict, stop and report.

## STEPS

For each slice: write the tests first, implement, run `node --test tests/*.test.mjs` from the `mytake` folder, fix, then commit with the message given. Paths are inside `mytake/`. If tests fail after three honest tries on one slice, stop, commit nothing broken and report.

### Slice 1 · Capture, validation, drafts (S1-01, S1-02, S1-03, S1-05, S1-06)

Files: `package.json` (`{"type":"module","private":true}`), `CONTEXT.md`, `web/index.html`, `web/style.css`, `web/app.js`, `web/strings.js`, `web/intake.js`, `web/drafts.js`, `tests/intake.test.mjs`, `tests/drafts.test.mjs`.

- `parseShared({title,text,url})` returns `{links, leftovers, title}`
- `checkUrl(text)` returns `{ok, reason, warning, host}`
- `newDraft(language)` and `editDraft(draft, changes)`, which raises `revision`
- `validateDraft(draft)` returns a list of `{field, code}` errors
- `createStore(adapter)` with `save`, `load`, `list`, `remove`, `saveRecovery`, `loadRecovery`, `clearRecovery`, plus `indexedDbAdapter()` and `memoryAdapter()`, which both offer the three recovery functions

Saving rule: Save draft makes a saved draft. The app also keeps one recovery copy of unsaved text on the phone, updated as you type, separate from saved drafts. It comes back after a restart and is cleared when you save or discard. A new share asks before replacing it. Give the editor a Discard button. A failed save keeps the recovery copy. Test all of this with the fake adapter (S1-05, S1-06).

Pitfalls:

- Count with `[...value].length`, not `.length`. Normalize line ends to LF. Refuse other control characters.
- Android apps often put the link inside `text`, not `url`. Strip trailing punctuation from found links, keeping paired brackets.
- `new URL()` turns decimal, hex and short IPv4 forms into dotted form, so check `url.hostname`. Strip a trailing dot.
- IPv6 hostnames keep brackets. Allow only `2000::/3`, and refuse `2001:db8::/32` and `2002::/16`.
- Refuse IPv4 `0/8`, `10/8`, `100.64/10`, `127/8`, `169.254/16`, `172.16/12`, `192.0.0/24`, `192.0.2/24`, `192.168/16`, `198.18/15`, `198.51.100/24`, `203.0.113/24` and `224/3`.
- Refuse single-word names and names ending in `localhost`, `local`, `internal`, `home.arpa`, `test`, `invalid` or `example`. `example.org` is allowed.
- Store the confirmed text, not `URL.href`.
- Warn when a query key contains `token`, `sig`, `signature`, `key`, `auth`, `session` or `password`, or starts with `x-amz-`, ignoring case. Test it (S1-03).
- IndexedDB is absent in Node, so keep it behind the adapter and test with the fake, including a failing save.

Commit: `MyTake stage 1: capture, validation and drafts`

### Slice 2 · Message and review (S1-07, S1-08)

Files: `web/message.js`, `tests/message.test.mjs`, updates to the page.

- `buildMessage(draft)` returns hook, take, question and link joined by `\n\n`, empty parts left out
- `fillCardText(take)` returns the take if it is 240 code points or fewer, else an empty string
- `approve(draft)` returns `{id, revision}` and `isStale(approval, draft)`

The preview shows the exact message. Never overwrite card text the person typed. The take is not edited to remove links. If the take already holds the source link, ask the person to remove it, so it appears once.

Commit: `MyTake stage 1: message and review`

### Slice 3 · Looks and cards (S1-09, S1-10, S1-11a, S1-11b)

Files: `web/looks.js`, `web/cards.js`, `web/looks/index.json`, `web/looks/{clock,paper-city,neon-grid}/look.json`, `tests/cards.test.mjs`, `tests/picture.test.mjs`.

- `await drawLook(ctx, look, palette, image)` draws `image` if given, else uses `look.draw` or loads `background.webp`
- `layoutText(ctx, text, box)` returns `{fits, size, lines}`, minimum size 40
- `cardPlan(draft, index, total)` returns the labeled text blocks
- `await drawCard(ctx, draft, index, total, {look, palette, image})`, with `total` 1 or 3
- The site name is the host without `www.`
- `shortLink(url)` returns the host and start of the path, cut with `…`
- `contrast(hexA, hexB)` and `checkPicture(bytes)` returning `{ok, type, width, height, reason}`

Put all text on a solid panel inside the 72 pixel margin, so contrast holds over any picture or own image.

Pitfalls:

- Canvas is absent in Node, so test layout with a fake context whose `measureText` returns a fixed width per code point.
- Break a very long word by code points.
- Use no `Math.random` or dates. Use a small seeded generator.
- Read width and height from the PNG or JPEG header before decoding. Then redraw with `createImageBitmap` and a canvas, keeping orientation. SVG is refused.
- `draft.picture` stores the redrawn picture, never the original file.
- `tests/picture.test.mjs` covers refusal (S1-11a). Removal of location data (S1-11b) is a browser check only.
- Use system fonts only.

**Art direction.** Draw with paths and fills. No emoji, no clip art, no stock two-color gradient as the picture.

- **Clock.** A huge dial runs off the top right, so only part of it fits. Two thick tapered hands at ten past ten throw long hard shadows toward the lower left. Heavy tick marks shrink with depth, and one warm lamp light falls across a dark table. Palettes: ink with brass, and cream with deep red.
- **Paper city.** Five layers of cut-paper buildings rise from the bottom, each with a rough hand-cut edge and a soft drop shadow on the layer behind. Far layers are pale and small, near ones dark and tall. A few windows are punched through and one large round paper sun sits off center. Palettes: dawn coral, and night blue.
- **Neon grid.** A floor grid runs in true perspective to a low horizon, with lines packed tighter far away. A large striped half disc sinks behind jagged black ridges. Lines glow through two or three wide faint strokes under a thin bright one. Palettes: magenta with cyan, and amber with violet black.

Commit: `MyTake stage 1: looks and cards`

### Slice 4 · Share, install, offline (S1-04, S1-12, S1-13, S1-14)

Files: `web/share.js`, `web/sw.js`, `web/manifest.webmanifest`, `web/icons/`, `tests/share.test.mjs`, `tests/sharetarget.test.mjs`, `tests/offline.test.mjs`.

- `shareDraft(nav, {text, files})` returns `shared`, `canceled`, `unsupported` or `failed`
- `readShareRequest(request)` in `intake.js` returns parsed fields or a refusal
- Worker register: `navigator.serviceWorker.register('./sw.js', {type:'module'})`
- Manifest `share_target`: action `./share`, method `POST`, enctype `multipart/form-data`, params `title`, `text`, `url`. Add it only after the share tests pass.

Pitfalls:

- Call `navigator.share` directly from the tap, with no `await` before it. Make the PNG files at preview time.
- `AbortError` means canceled. Success means "Shared to an app (delivery unknown)", never sent.
- Check `navigator.canShare({files})`. Offer downloads and Copy message and Copy link otherwise.
- Add a Copy picture description button next to Copy message. It copies `alt`, since share menus usually drop it (S1-12).
- The share launch reloads the page. Load the recovery copy before the shared item is offered, then ask before replacing it (S1-05).
- The worker answers the share POST with `Response.redirect('./?shared=1', 303)`. Keep the fields in memory only and hand them to the page by message. Never put them in Cache, IndexedDB, the address or `console`. Once the person accepts them into the editor they are draft text, and the recovery copy holds them.
- Check size after reading the body, since the length header may be missing. Use `getAll` to catch repeated keys.
- Answer page loads from the cached `index.html` and ignore the query, so `./?shared=1` opens offline. Cover this in `offline.test.mjs` (S1-13).
- Precache the shell and looks. On update delete only old caches starting `mytake-`. Never touch IndexedDB.
- Add a content security policy meta tag with `default-src 'self'; img-src 'self' blob: data:; connect-src 'self'; form-action 'self'`.
- `offline.test.mjs` fails on any outside `http` address used as a source in `web/`, and on a precache entry that does not exist.
- Make the 192 and 512 pixel PNG icons with a script run from standard input with `node --input-type=module`, using only `node:zlib` and `node:fs`. Create no script file. Commit the icons.

Commit: `MyTake stage 1: share, install and offline`

### Manual look

Serve from the `mytake` folder with `python3 -m http.server 8080 --bind 127.0.0.1 --directory web`, then stop the server when done. List for Luisfe what to check at `http://localhost:8080` in desktop Chrome at phone width (360 and 320 pixels): paste with zero, one and several links; a private address; save, reload and delete; unsaved text back after a restart, and gone after save or discard; a new share over unsaved text; the three copy buttons; offline `./?shared=1`; location data gone from a redrawn picture (S1-11b); a failed fit; all six look and palette pairs; own picture and an SVG refusal; Spanish; keyboard only; 200 percent zoom; offline reload; the Network panel showing no outside request.

## DONE

- Four slice commits, each with passing tests.
- Every test S1-01 to S1-14 (S1-11 is split into S1-11a and S1-11b) is passed, or listed as not run with the reason. Browser and phone checks you did not run are never called passed.
- `04_execute/stage-1-review.md` holds the receipt below.
- Commit the review file as `MyTake stage 1: review receipt`.
- Push only with `git push -u origin opencode/mytake-stage-1`. Then STOP.

## RETURN

```text
Branch:
Commits (hash and message):
Model name shown by OpenCode:
Files added or changed:
Tests run, with real output:
Tests not run, and why:
Refusal case shown (input and message):
Contract gaps found:
Rollback (commits to revert):
Next step: Claude opens the pull request, then Luisfe reviews
```
