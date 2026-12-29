# Step 05 · Pictures

*`D` is `agents/builder/outputs/orchestration/takemix`. Commands and short file names on this sheet are relative to the app folder, [`D/04_execute/mytake/`](../../../04_execute/mytake/AGENTS.md). Test IDs keep their earlier `S` prefix.*

**Goal.** Turn a take into striking pictures and share them.

**You will be able to:** Make an image post, a three-card carousel, a tall still and a link preview picture, and share them from the phone.

## Reads

[the contract](../../02_contract/mytake-contract-2026-12-29.md), [the build reference](reference-2026-12-29.md), this sheet, `public/drafts.js`, `public/message.js`, `public/share.js`, `public/app.js`, `public/sw.js` and `test/free/offline.test.js`.

## Steps

1. Write the tests first. Canvas does not exist in tests, so test layout with a fake context whose `measureText` gives a fixed width per code point.
2. Sizes: image post and each carousel card 1080 by 1350 PNG. Still 1080 by 1920 PNG. Link preview 1200 by 630 JPEG under 600,000 bytes, lowering quality from 0.85 until it fits.
3. `public/looks.js`: `await drawLook(ctx, look, palette, image)` draws `image` if given, else the look's drawing function, at the canvas size.
4. `public/cards.js`: `layoutText(ctx, text, box)` returns `{fits, size, lines}` with a smallest size of 40. Also `cardPlan(draft, index, total)`, `await drawCard(ctx, draft, index, total, {look, palette, image})` with `total` 1 or 3, `makeStill(...)`, `makeLinkPreview(...)`, `shortLink(url)` (host and start of path, cut with `…`), `contrast(hexA, hexB)` and `checkPicture(bytes)` returning `{ok, type, width, height, reason}`.
5. Content: post shows hook, card text, site name and short link. Carousel card 1 hook, card 2 card text, card 3 the question or an invitation to read the original, plus site name and link. Each picture carries "My take" or "Mi opinión". Put all text on a solid panel inside a 72 pixel margin, contrast at least 4.5 to 1. Text wraps, then shrinks to no less than 40 pixels, else say it does not fit and block export. Pictures need a hook. The still shows the hook and the take, with the same label. A long take follows the same rule: it wraps, then shrinks to no less than 40 pixels, else say it does not fit and block the still.
6. Own picture: PNG or JPEG, at most 5 MiB and 16 megapixels, checked by first bytes, read size from the header before decoding, redrawn with `createImageBitmap` keeping orientation so location data is removed. Store only the redrawn copy in `draft.picture`. Refuse SVG and other files. The person confirms they may use it. Ask for a picture description (`alt`).
7. Use no `Math.random` or dates in drawings. Use a small seeded generator. System fonts only.
8. Three starter looks, each with two palettes. Draw with paths and fills. No emoji, no clip art, no stock two-color gradient as the picture.
   - **Clock.** A huge dial runs off the top right, so only part of it fits. Two thick tapered hands at ten past ten throw long hard shadows toward the lower left. Heavy tick marks shrink with depth, and one warm lamp light falls across a dark table. Palettes: ink with brass, and cream with deep red.
   - **Paper city.** Five layers of cut-paper buildings rise from the bottom, each with a rough hand-cut edge and a soft drop shadow on the layer behind. Far layers are pale and small, near ones dark and tall. A few windows are punched through and one large round paper sun sits off center. Palettes: dawn coral, and night blue.
   - **Neon grid.** A floor grid runs in true perspective to a low horizon, with lines packed tighter far away. A large striped half disc sinks behind jagged black ridges. Lines glow through two or three wide faint strokes under a thin bright one. Palettes: magenta with cyan, and amber with violet black.
9. Sharing: make the files at preview time. Share files when `navigator.canShare({files})` allows it, else offer downloads, Copy message and Copy link. Add Copy picture description, since share menus usually drop it. An edit makes the approval stale.
10. The original thumbnail is never an input of any drawing function.
11. Add new files to `PRECACHE` and raise `CACHE_VERSION`.

### Stop if

- A look would need a downloaded picture or font.

## Writes

- The code under [Code goes here](#code-goes-here).
- `D/04_execute/receipts/step-05.md` in the [receipt format](reference-2026-12-29.md#receipt-format). Add: which checks ran on a phone and which only on a desktop.
- `D/STATUS.md`: this step's row and the Now table. Never a line under Decisions.
- Commit message: `MyTake step 05: looks, pictures and sharing`

## Code goes here

Change only these files. A file the step needs that is not listed means STOP.

`D/04_execute/mytake/public/looks.js`, `D/04_execute/mytake/public/cards.js`, `D/04_execute/mytake/public/looks/index.json`, `D/04_execute/mytake/public/looks/clock/look.json`, `D/04_execute/mytake/public/looks/paper-city/look.json`, `D/04_execute/mytake/public/looks/neon-grid/look.json`, `D/04_execute/mytake/public/share.js`, `D/04_execute/mytake/public/index.html`, `D/04_execute/mytake/public/app.js`, `D/04_execute/mytake/public/strings.js`, `D/04_execute/mytake/public/style.css`, `D/04_execute/mytake/public/sw.js`, `D/04_execute/mytake/test/free/cards.test.js`, `D/04_execute/mytake/test/free/picture.test.js`.

## Done when

- S05-T1: a long word breaks by code points and text shrinks to no less than 40.
- S05-T2: too much text gives `fits` false and blocks export (refusal).
- S05-T3: every palette's panel passes 4.5 to 1.
- S05-T4: the plan for one card and for three cards holds the parts above, labeled in both languages.
- S05-T5: an SVG, a text file named `.png`, or a 20 megapixel header is refused (refusal).
- S05-T6: the precache test of step 04 still passes.
- S05-T7, in `test/free/cards.test.js`: the still draws the hook and the take, and a take too long for it gives `fits` false and blocks the still (refusal).

**Allowed case:** a post and three cards hold their parts in both languages (S05-T4).

**Refusal case:** too much text blocks the export (S05-T2).

**Commands:** in `D/04_execute/mytake/`, `npm test` and `npm run check` pass, and the receipt shows their real output.

**Check by hand on phone or desktop:** All six look and palette pairs, post and carousel and still. Share to one app. Cancel once and see that it is not called sent. Use your own photo, save the result and check that it has no location. A desktop check of files does not count as a phone check.

## Your decision

Only Luisfe does these:

At the end: try sharing on the phone and say which looks are good.

Then, after the pull request and its independent review, Luisfe answers `approve`, `revise` or `hold`. Merging approves this one step only. It moves no Builder stage. The answer is recorded under Decisions on the [status page](../../../STATUS.md).
