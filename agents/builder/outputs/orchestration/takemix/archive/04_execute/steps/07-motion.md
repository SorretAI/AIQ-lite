# Step 07 · Motion

*`D` is `agents/builder/outputs/orchestration/takemix`. Commands and short file names on this sheet are relative to the app folder, [`D/04_execute/mytake/`](../../../04_execute/mytake/AGENTS.md). Test IDs keep their earlier `S` prefix.*

**Goal.** Make a 2 to 3 second loop and a 6 to 15 second reel as silent MP4 video in the browser.

**You will be able to:** Save or share a moving version of a take, or get a still picture when the phone cannot make video.

## Reads

[the contract](../../02_contract/mytake-contract-2026-12-29.md), [the build reference](reference-2026-12-29.md), this sheet, `package.json`, `public/looks.js`, `public/cards.js`, `public/share.js`, `public/sw.js`, `scripts/lib/axi.mjs`, `THIRD-PARTY.md` and, if step 06 is built, `public/plus/looks/`.

## Steps

1. Run `npm install --save-exact mediabunny@1.66.8`. It is under MPL-2.0. Add it to `THIRD-PARTY.md`.
2. `scripts/vendor.mjs` copies `node_modules/mediabunny/dist/bundles/mediabunny.min.mjs` to `public/vendor/` unchanged. It uses `runCli` with a 30 second limit and exports `vendor(from, to, {force})`. A missing target is copied, an equal one is left alone with `status: unchanged`, and a different one exits 1 unless `--force` is given. Write `scripts/vendor.test.mjs` first. Add the script `"vendor": "node scripts/vendor.mjs"`, run it and commit the copy.
3. Write the tests first.
4. `public/motion.js`: `loopPlan()` returns `{fps: 30, seconds: 3}`. `reelPlan(draft)` returns segments hook 3 s, card text 5 s, question or invitation 3 s, at 30 frames a second. `canMakeVideo(lib, width, height)` uses `lib.canEncodeVideo("avc", {width, height})` and returns false on any error. `makeVideo(lib, canvas, drawFrame, seconds)` returns a `Blob`. `lib` is passed in so tests use a fake. `exportReel(lib, canvas, drawFrame, draft, still)` returns `{kind: "video", blob}`, or `{kind: "still", blob}` from `still()` when `canMakeVideo` is false or `makeVideo` fails.
5. The calls, with `lib` from `import("./vendor/mediabunny.min.mjs")`: `new Output({format: new Mp4OutputFormat({fastStart: "in-memory"}), target: new BufferTarget()})`, `new CanvasSource(canvas, {codec: "avc", bitrate: QUALITY_HIGH})`, `output.addVideoTrack(src, {frameRate: 30})`, `await output.start()`, for each frame draw then `await src.add(i / 30, 1 / 30)`, then `await output.finalize()`. Size 1080 by 1920.
6. `drawLook(ctx, look, palette, image, t)` gets `t` from 0 to 1. Code-drawn looks move gently and the frame at 1 equals the frame at 0. A rendered look (step 06, if present) plays its `loop.mp4`: set `video.currentTime`, wait for `seeked`, then draw. Own pictures move by a slow zoom.
7. When video cannot be made, say so plainly and offer the 1080 by 1920 still. Show progress and a Cancel button. Honor reduced motion by not playing previews on their own.
8. No sound. Share or download the MP4 with the step 05 rules.
9. `workstation/webp/make-webp.mjs` takes `in.mp4 out.webp` and runs `ffmpeg -y -t 3 -i in.mp4 -vf "fps=15,scale=640:-1:flags=lanczos" -c:v libwebp_anim -lossless 0 -q:v 75 -loop 0 -an out.webp`. Export `ffmpegArgs(input, output)` for the test. Pass arguments as a list, never through a shell. It uses `runCli` with a 150 second limit: no argument shows the home view. An existing `out.webp` needs `--force` (checked before `ffmpeg` runs, so the list above stays). Stop `ffmpeg` after 120 seconds, send its output to stderr, and report success only when it exits 0 and the file is not empty. This is optional and only on the computer.
10. Add new files to `PRECACHE` and raise `CACHE_VERSION`.

### Stop if

- Another video library or a server-side render would be needed.

## Writes

- The code under [Code goes here](#code-goes-here).
- `D/04_execute/receipts/step-07.md` in the [receipt format](reference-2026-12-29.md#receipt-format). Add: phone result as works, fails or not tried. Never call desktop success a phone success.
- `D/STATUS.md`: this step's row and the Now table. Never a line under Decisions.
- Commit message: `MyTake step 07: loops, reels and still fallback`

## Code goes here

Change only these files. A file the step needs that is not listed means STOP.

`D/04_execute/mytake/package.json`, `D/04_execute/mytake/package-lock.json`, `D/04_execute/mytake/public/vendor/mediabunny.min.mjs`, `D/04_execute/mytake/scripts/vendor.mjs`, `D/04_execute/mytake/scripts/vendor.test.mjs`, `D/04_execute/mytake/public/motion.js`, `D/04_execute/mytake/public/looks.js`, `D/04_execute/mytake/public/cards.js`, `D/04_execute/mytake/public/index.html`, `D/04_execute/mytake/public/app.js`, `D/04_execute/mytake/public/strings.js`, `D/04_execute/mytake/public/sw.js`, `D/04_execute/mytake/workstation/webp/make-webp.mjs`, `D/04_execute/mytake/workstation/webp/README.md`, `D/04_execute/mytake/test/free/motion.test.js`, `D/04_execute/mytake/scripts/make-webp.test.mjs`, `D/04_execute/mytake/THIRD-PARTY.md`.

## Done when

- S07-T1: `reelPlan` is 11 seconds and 330 frames, and `loopPlan` is 90 frames.
- S07-T2: a fake library that says no gives `canMakeVideo` false (refusal).
- S07-T3: a fake library that throws gives false, not a crash (refusal).
- S07-T4: with a fake library, frame times are `i / 30` and `finalize` is called once.
- S07-T5: a draft with no hook does not start a video (refusal).
- S07-T6: `ffmpegArgs` equals the list above.
- S07-T7, in `scripts/vendor.test.mjs`: a different target is not replaced without `--force` (refusal), and `--bogus` exits 2.
- S07-T8, in `scripts/make-webp.test.mjs`: an existing output without `--force` exits 1 before `ffmpeg` runs, and `--bogus` exits 2 (refusal).
- S07-T9, in `test/free/motion.test.js`: `makeVideo` with a fake library adds one video track and no audio track (refusal).
- S07-T10, in `test/free/motion.test.js`: `exportReel` returns the still when the fake library says no or throws while encoding, and the video otherwise.

**Allowed case:** frames are written at 30 a second and the video is finished once (S07-T4).

**Refusal case:** a phone that cannot make video gets `false` and the still picture (S07-T2).

**Commands:** in `D/04_execute/mytake/`, `npm test` and `npm run check` pass, and the receipt shows their real output.

**Check by hand on phone or desktop:** Desktop Chrome and the phone: make a loop and a reel with each look, play them, check 1080 by 1920 and no sound. Record the phone model, how long it took and whether it failed. Try `make-webp` once if `ffmpeg` is installed.

## Your decision

Only Luisfe does these:

At the end: try it on the Android phone. Making video there is untested.

Then, after the pull request and its independent review, Luisfe answers `approve`, `revise` or `hold`. Merging approves this one step only. It moves no Builder stage. The answer is recorded under Decisions on the [status page](../../../STATUS.md).
