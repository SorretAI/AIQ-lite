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

Luisfe said yes to `setup --programs-only` and to starting the helper. The helper then took in one public TikTok, 82 seconds, in Spanish. Nothing logs which page or session sent the link, so the button press itself is not proven here. Result: `done`, with title, author, hook, 5 points and the whole transcript. No sign-in and no cookies. The original stays on this computer, folder 0700 and file 0600. No icon and no daily clean-up were added.

One video only. Instagram, short links and a refused video were not tried for real.

## Departures from the sheet

- While working, the button is off by `aria-disabled` and ignored clicks, so keyboard focus is not lost.
- `runProgram` got a `graceMs` option, so a stopped take can stop its own programs.

## Gaps

- The transcript has a few misheard words, mostly local names. The words cannot be corrected on the page yet.
- Some points are cut mid-sentence, because they follow the transcript's line breaks. This gap is from R1.
- The page itself was not seen by the reviewer: only the helper's answer was checked.
- The helper does not start by itself after a restart of the computer.
- Clear hides a result, but a reload brings it back while the helper runs.
- The built-in browser could not register the offline worker (`sw.js`). The same error was there before this step; not looked into.

## Decision

Pending: `approve`, `revise` or `hold`.
