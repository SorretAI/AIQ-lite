# Step R1c receipt

- **Step:** R1c · Any link in, to the [sheet](../steps/r1c-any-link.md). Authority: [change 03](../../02_contract/mytake-contract-change-03.md), approved 29 December 2026
- **Commits:** part A, the tool that reads a link, `107d1fda` on `builder/mytake-reel` in the private repository. Parts B and C, the app, `4a20c4de` on `claude/project-thread-c9sdtt`, [pull request 16](https://github.com/SorretAI/AIQ-lite/pull/16) (draft). That branch also holds everything of `builder/mytake-reels-first`
- **Model:** Claude Sonnet 5.6 wrote it. Claude Opus 5.6 designed it and checked it. Separate Claude Sonnet 5.6 readers reviewed it
- **Date:** 29 December 2026

## Checks

| Command | Before | After |
|---|---|---|
| Tool: `node --test`, with fakes | 226 pass | 270 pass |
| App: `npm test` | 33 and 58 pass | 37 and 83 pass, 0 fail, 0 skipped |
| App: `npm run check` | clean | clean |

Part A was built and reviewed before the app work. The app tests ran on GitHub only, for `4a20c4de`. Luisfe asked for no test runs in the cloud sandbox. No earlier app test was changed for parts B and C.

The page was looked at in a real browser at 320 x 568 pixels, with made-up answers: news, blog, page, post, reel, video, a sign-in wall, a failed save, a good save, a reload, and a new share while an older result is there. The progress line was on the screen after each press. Nothing was wider than the screen. English and Spanish.

## What a person sees now

- "Use this" takes any link: a news story, a blog, a page, a post or a video.
- The result starts with the kind and the site, then title, author, date and the text or the transcript. Videos also show the hook and points. Missing fields say "not given". The picture is a link and is not loaded by itself.
- A site that wants a sign-in gives one plain line, what was found, and a box to paste the text yourself, with "Save text" (20,000 characters at most).
- Progress stands under the button that was pressed, also under "Save text".
- An older result never stands under a new share. It stands under the paste box.

## Reviews

Separate readers checked every version of the app code. The last one read `4a20c4de` and found nothing to repair. What was repaired before:

- The advice for a pasted text that the tool refuses.
- A page that only says it holds a video got a transcript line although it has none.
- An older result stood under a new share, also after a press that failed, and after Help and Back.
- After "Save text" the line was above the button or off the screen. Focus now moves to the result.

## Departures from the sheet

- Hook and points stay above the transcript, as in R1b.
- The link that was used shows with its result. It does not show while MyTake is working or after a refusal, so change 03's "the page shows which one" is only partly met.
- For a private post there is no paste box, because the sheet names only `sign_in_needed`. The tool would accept the text.
- Commits in the cloud were made with git, because `jj` is not installed there.

## Gaps

- No real link has gone through the new page yet, and no phone. It is not known whether Chrome installs MyTake as a real app from the cable address, which sharing from other apps needs.
- Text typed in the box is lost by a reload.
- When a new share arrives while an older link is still being read, both buttons are off and the progress stands under the paste box.
- Clear hides a result, but a reload brings it back while the helper runs (as in R1b).
- No screen reader was tried.

Found in the tool, part A, by reading:

- A sign-in wall that answers like a normal page is saved as that page.
- A video with no stated length is downloaded first and only then refused when it is over 10 minutes.
- A site that limits requests is reported as wanting a sign-in.

## Real tries

Not done yet. Luisfe runs a phone test script on their own computer, with the phone on a cable. It asks for one real link of each kind (news, blog, TikTok, Instagram, Facebook, X, YouTube) and writes a report. This receipt then gets what came back for each one, also the refusals.

## Decision

Pending: `approve`, `revise` or `hold`. Merging pull request 16 approves this step only.
