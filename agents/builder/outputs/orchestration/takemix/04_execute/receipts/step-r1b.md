# Step R1b receipt

- **Step:** R1b · "Use this" starts R1, to the [sheet](../steps/r1b-use-this.md) at `382e801e`
- **Commits:** app `b4ace01a` on `builder/mytake-reels-first`; tool `a61a4f12` on `builder/mytake-reel` in the private repository. Not pushed
- **Model:** Claude Sonnet 5.6 wrote it. Claude Opus 5.6 led and reviewed it
- **Date:** 29 December 2026

## Checks, run again by the reviewer

| Command | Before | After |
|---|---|---|
| Tool: `node --test` | 188 pass | 226 pass, 0 fail, 0 skipped |
| App: `npm test` | 25 and 38 pass | 33 and 52 pass, 0 fail, 0 skipped |
| App: `npm run check` | clean | clean |

By hand, in a temporary home folder: `serve` answers; a second `serve` says `already_running`, exit 0; unknown options give exit 2 with the valid list; a call with no header, with an `Origin` or with another Host gets 403; text without a link gets `no_reel_link`. On the running app, signed out, `/api/reel` answers `forbidden`.

## First real download, 29 December

Luisfe said yes to `setup --programs-only` and to starting the helper. The helper then took in one public TikTok, 82 seconds, in Spanish. "Use this" was pressed on the phone, over USB, with a short link. Result: `done`, with title, author, hook, 5 points and the whole transcript. No sign-in and no cookies. The original stays on this computer, folder 0700 and file 0600. No icon and no daily clean-up were added.

One video only. Instagram and a refused video were not tried for real.

## Revision, 29 December

Luisfe answered `revise`: "Add "Use this" beside the shared link; leave the word and sentence fixes for later".

- "Use this" now also stands beside what the phone sent. It sends the shared link without copy and paste. A link in both fields is sent once. Both buttons are off while a reel is worked on.
- Where `/api/reel` answers 404, the new button is hidden, because a press would show nothing.
- Files: `public/index.html`, `app.js`, `reel.js`, `sw.js` (cache version 4), and their tests in `scripts/`.
- Checks, run again by the reviewer: `npm test` 33 and 58 pass, 0 fail, 0 skipped; `npm run check` clean.
- On the phone, with the paste box empty: the press took the helper from `done` to `working` to `done`. The reel was already saved, so nothing was downloaded again. A new reel through this button was not tried.
- Claude Sonnet 5.6 wrote it. Claude Opus 5.6 reviewed it. Not committed yet.

## Departures from the sheet

- While working, the button is off by `aria-disabled` and ignored clicks, so keyboard focus is not lost.
- `runProgram` got a `graceMs` option, so a stopped take can stop its own programs.

## Gaps

- The transcript has a few misheard words, mostly local names. The words cannot be corrected on the page yet.
- Some points are cut mid-sentence, because they follow the transcript's line breaks. This gap is from R1.
- On a phone, the progress line and the result are below the paste box, so a press of the upper button shows nothing on screen until you scroll.
- The helper does not start by itself after a restart of the computer.
- Clear hides a result, but a reload brings it back while the helper runs.
- The built-in browser could not register the offline worker (`sw.js`). The same error was there before this step; not looked into.

## Decision

`revise` on 29 December, done as above. Pending again: `approve`, `revise` or `hold`.
