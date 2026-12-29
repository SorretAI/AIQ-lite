# Step 06 · Workstation looks

*`D` is `agents/builder/outputs/orchestration/takemix`. Commands and short file names on this sheet are relative to the app folder, [`D/04_execute/mytake/`](../../../04_execute/mytake/AGENTS.md). Test IDs keep their earlier `S` prefix.*

**Goal.** Make richer looks on the computer with Blender, and give Lobster a short trial.

**You will be able to:** Pick at least one rendered 3D look with a still and a short loop.

## Reads

[the contract](../../02_contract/mytake-contract-2026-12-29.md), [the build reference](reference-2026-12-29.md), this sheet, `public/looks.js`, `public/app.js`, `public/sw.js`, `src/plus.ts`, `src/access.ts`, `test/server/plus.test.js` and `THIRD-PARTY.md`.

## Steps

1. LUISFE: show the output of `blender --version` and `ffmpeg -encoders`. Expected: Blender 5.2 and a line with `libx264`. If `libx264` is missing, STOP.
2. Write the tests first. The `/plus/` level check already exists from step 01. `scripts/looks.test.mjs` reads the pack files with `node:fs`.
3. `workstation/blender/LICENSE-NOTICE.md` says: these scripts use Blender's Python interface, are separate tools, and are offered under GPL-3.0-or-later. They are not part of the app.
4. `render_look.py` builds a scene in code (no downloaded models or textures) and takes `--look ID --out DIR --width --height --frames --force` after `--`. It follows [Script commands](reference-2026-12-29.md#script-commands): `--help`, `--version`, a home view with no argument, a named unknown argument with exit 2, and no overwrite of frames without `--force`. Check first that Blender passes the exit code on: run it with `-- --bogus`, then `echo $?`. If it does not print 2, write that in the receipt. The loop is 90 frames at 30 frames a second, and the last frame leads back to the first. Render with `blender -b --factory-startup --python workstation/blender/render_look.py -- --look clock --out out/blender/clock --width 270 --height 480 --frames 3` as a small test first, then at 1080 by 1920.
5. Render stills at 1080 by 1350, 1080 by 1920 and 1200 by 630 as JPEG, each under 1 MiB (preview under 600,000 bytes).
6. Make the loop: `ffmpeg -y -framerate 30 -i out/blender/clock/frame_%04d.png -c:v libx264 -pix_fmt yuv420p -an -movflags +faststart public/plus/looks/clock-3d/loop.mp4`. Keep it under 4 MiB.
7. `look.json` is the manifest: `{"id","label":{"en","es"},"kind":"rendered","stills":{"post","still","preview"},"loop","seconds"}`. `rights.json`: `{"look","made_by","made_on","tools","outside_assets": [],"note"}`. `outside_assets` must be empty.
8. `public/plus/looks.js`: `loadPacks(fetcher)` reads `index.json` and returns the looks. `app.js` loads it with `import()` only when `GET /api/me` shows `pass` or higher. `drawLook` uses the still of the right size when the look is `rendered`.
9. Lobster trial, time box 2 hours and 3 attempts. Copy the window and frame lines from a sample shipped with Lobster. Do not guess the API. Draw one shape and call `gl.screenshot("frame.png")` in a normal window. Headless mode has no real drawing. Xvfb (a virtual screen) is untested.
10. If no frame is saved after 3 attempts, write the commands and the full output in `workstation/lobster/README.md` and finish with Blender only. That counts as done.
11. Add each tool to `THIRD-PARTY.md`.

### Stop if

- A render would take more than 8 hours in all, or would need a rented machine.
- A script would need an outside asset.

## Writes

- The code under [Code goes here](#code-goes-here).
- `D/04_execute/receipts/step-06.md` in the [receipt format](reference-2026-12-29.md#receipt-format). Add: Blender version, render times, Lobster result with its real output, and file sizes.
- `D/STATUS.md`: this step's row and the Now table. Never a line under Decisions.
- Commit message: `MyTake step 06: rendered looks and Lobster trial`

## Code goes here

Change only these files. A file the step needs that is not listed means STOP.

`D/04_execute/mytake/workstation/blender/LICENSE-NOTICE.md`, `D/04_execute/mytake/workstation/blender/render_look.py`, `D/04_execute/mytake/workstation/blender/README.md`, `D/04_execute/mytake/workstation/lobster/frame.lobster`, `D/04_execute/mytake/workstation/lobster/README.md`, `D/04_execute/mytake/public/plus/looks.js`, `D/04_execute/mytake/public/plus/looks/index.json`, `D/04_execute/mytake/public/plus/looks/<id>/` (holding `look.json`, `rights.json`, `post.jpg`, `still.jpg`, `preview.jpg`, `loop.mp4`), `D/04_execute/mytake/public/app.js`, `D/04_execute/mytake/public/looks.js`, `D/04_execute/mytake/public/strings.js`, `D/04_execute/mytake/public/sw.js`, `D/04_execute/mytake/scripts/looks.test.mjs`, `D/04_execute/mytake/test/server/plus.test.js`, `D/04_execute/mytake/THIRD-PARTY.md`.

## Done when

- S06-T1: an owner gets 200 for `/plus/looks/index.json`.
- S06-T2: a caller with no session gets 403 (refusal).
- S06-T3: an unknown `/plus/` file needs `admin`, so `free` gets 403 (refusal).
- S06-T4: every pack has `look.json` and `rights.json` with empty `outside_assets`, and every named file exists.
- S06-T5: every still and loop is within its size limit.

**Allowed case:** the owner gets the look list (S06-T1).

**Refusal case:** a caller with no session gets 403 (S06-T2).

**Commands:** in `D/04_execute/mytake/`, `npm test` and `npm run check` pass, and the receipt shows their real output.

**Check by hand on phone or desktop:** Signed in, pick the rendered look and export a post. Signed out, it is not offered. Watch each loop ten times and look for a jump.

## Your decision

Only Luisfe does these:

- Install Blender 5.2 LTS (5.2.6 was proposed) from blender.org, then run `blender --version`.
- For Lobster: download it from its GitHub project (`aardappel/lobster`) and build or unpack it. No version is fixed, so write down the commit or release used. Check first.
- Rendering runs on this computer only. A rented machine needs Luisfe's yes first.

Then, after the pull request and its independent review, Luisfe answers `approve`, `revise` or `hold`. Merging approves this one step only. It moves no Builder stage. The answer is recorded under Decisions on the [status page](../../../STATUS.md).
