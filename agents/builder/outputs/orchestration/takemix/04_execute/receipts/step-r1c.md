# Step R1c receipt

The latest [corrections and checks](#r1c-corrections) cover `b23ebc19`. The original evidence below covers `4a20c4de`.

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

## What a person saw at `4a20c4de`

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

## R1c corrections

On 29 December 2026, Codex updated the candidate on draft PR 16 from `be6652be`. The checks above describe the previous build. Change 03 and the R1c sheet still govern this step. The reviewed app revision is `b23ebc192c2140c30192428bf4ebd128f998abea`.

- **B** · `fbed3e4e` counts the request bytes including JSON spacing and escapes. A valid request without pasted text used to reach the fake helper at 32,769 bytes. It now returns 400 `bad_text` without a call. The limits are 32,768 bytes ordinarily and 152,768 with valid pasted text. Both boundaries and the next byte passed, along with the Unicode limits and the original access checks.
- **C** · `bf5a03c3` and `b23ebc19` show the first link while waiting and after a refusal. The initial request still carries the full share. A link supplied by the helper takes precedence. An empty Link row previews the address without changing what Copy returns.
- **Recovery** · Private and sign-in refusals allow manual text. Confirm an ambiguous destination before saving. After a reload with no link from the helper, enter the original link explicitly. Failed saves keep the draft and metadata. Success, Clear and sign-out erase the draft. A reload also loses it because it stays in memory.
- **Video** · English and Spanish separate duration, opening excerpt, highlights and full transcript. The word count uses the transcript alone. Long videos show that only details were saved. Old reels without kind or site still open. The shell cache is version 6.

### Offline verification

| Check | Result |
|---|---|
| `npm ci` | Installed the locked dependencies from cache |
| `npm test` | 39 worker and 92 script tests passed, zero failed or skipped. All earlier tests are unchanged |
| `npm run check` | Worker types and TypeScript passed |
| Chrome at 320 × 568 with fake answers | In both languages, progress was visible 16 px below each Use this button and Save text. Targets measured at least 44 px. Focus stayed on the button and moved to the result heading after saving. No horizontal overflow |
| Independent read-only review by GPT-6 Luna | All 68 app script tests passed. A sign-in refusal recovered with the correct link. An ambiguous save sent nothing until confirmation. No blocking findings |

The helper may report only that it is working after a reload. The page cannot identify that job from a pending share. An older result remains separate under the paste box. No screen reader or real phone was tested on this revision.

## Real tries

Pending for this revision. Try news, a blog, TikTok, Instagram, Facebook, X and YouTube individually. Share each item to MyTake and press Use this only for that intake. Check the link, progress, kind and result or refusal. For a private post, check the destination before saving text. Record only sanitized outcomes here.

## Decision

Pending: `approve`, `revise` or `hold`. Merging pull request 16 approves this step only.
