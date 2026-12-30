# Step R1 receipt

- **Step:** R1 · Take in: link to transcript, to the [sheet](../steps/r1-take-in.md) approved at `c5558d97`
- **Branch and commit:** `builder/mytake-reel` in the private repository, commit `fa45b4ad` there. Not pushed
- **Model:** Claude Sonnet 5.6 wrote it. Claude Haiku reviewed it. Claude Opus 5.6 led, and checked the repairs
- **Files:** 41 added in `P`, none elsewhere: the command (`bin/`, `lib/`), the review page (`page/`), the tests (`test/`, `testkit/`), `CONTEXT.md`, `THIRD-PARTY.md`, `package.json`. No packages

## Commands run with real output

`node --test`, before the code existed:

```text
ℹ tests 117
ℹ pass 0
ℹ fail 117
ℹ cancelled 0
ℹ skipped 0
```

`node --test`, the cases added after the review, before the repairs:

```text
ℹ tests 188
ℹ pass 169
ℹ fail 19
ℹ cancelled 0
ℹ skipped 0
```

`node --test --test-reporter=spec`, final, run by the lead on Node 26. The 188 count the cases inside the 20 tests:

```text
✔ R1-T14 wrong use exits 2 with the valid options and starts no program (134.759315ms)
✔ R1-T15 home, view, --full, --help and the version options match saved output (320.797057ms)
✔ R1-T3 refused addresses start nothing; short links are checked hop by hop (443.118276ms)
✔ R1-T4 a link with ? and # parts is saved and passed on without them (462.323291ms)
✔ R1-T5 a link that looks like an option or holds shell signs stays data (226.587058ms)
✔ R1-T1 a sample link becomes a saved reel with transcript, hook, points and source (999.39797ms)
✔ R1-T2 other clipboard text, two links or 5,000 characters store and show nothing (2633.483698ms)
✔ R1-T6 private and blocked videos fail with a reason and are not tried another way (744.081225ms)
✔ R1-T7 limits give their codes and leave no program or half file (1764.0131ms)
✔ R1-T8 one reel at a time; a stale lock is cleared (7620.560216ms)
✔ R1-T9 the same link is already_done; --again makes a new one (443.84886ms)
✔ R1-T18 the programs get exactly the options of C3, C4 and C6 (719.343555ms)
✔ R1-T13 no speech, and saved sample texts give the expected hook and points (637.732513ms)
✔ R1-T11 only this computer with the key gets the page (108.387988ms)
✔ R1-T12 hostile titles and transcripts are plain text and change nothing (405.514299ms)
✔ R1-T17 English and Spanish, nothing from outside, a strict policy, size and focus (95.081298ms)
✔ R1-T20 working to done without reload, data only from commands, keyboard, and open returns (2073.607283ms)
✔ R1-T10 originals of 7 days go, 6 days stay, and no link is followed (43.959776ms)
✔ R1-T19 take cleans first, the timer catches up, and the icon runs take --clipboard --open (276.24151ms)
✔ R1-T16 setup twice gives one icon and one timer; a move updates both; a missing program is named (1483.711353ms)
ℹ tests 188
ℹ pass 188
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
```

The writer also ran the final suite three times on Node 26 and once on Node 24: 188 pass, 0 fail.

**One refusal.** The clipboard holds other text, `take --clipboard`: `status: no_reel_link`, "No reel link found. Copy a TikTok or Instagram link and click again.", exit 1. No program for the download starts and nothing from the clipboard is kept (R1-T2).

## Review

```text
Reviewer: Claude Haiku, not the writer. It ran the suite itself: 170 pass, 0 fail
Allowed case: R1-T1, a sample link becomes a transcript with hook and points
Refusal case: R1-T2, other clipboard text stores nothing
Result: no serious fault. Five small points repaired
Lead's own reading: two faults, both repaired
Repairs checked by the lead, not by the first reviewer again
Human decision: pending
```

| Found | Repaired |
|---|---|
| A video number or a name in a link could decide the reason for a failure | Only the program's own error line counts |
| A failure before the reel existed opened the page without a reason | The page shows it, in both languages |
| A sixth request was sent before refusing a long chain of hops | No sixth request |
| A lock without a start time was never cleared; `setup` out of time gave an unclear message; download progress could reach the output cap; R1-T1 did not compare the points | All four |

**Tried in a real browser** with a made-up reel: the key leaves the address, working turns into done without a reload, a reload still works, the used key and no key get 403, hostile text stays text, Spanish by keyboard, focus is visible, 16px text, controls 44px or taller.

## Differences from the sheet

- `view` and the home view also have `--json`, so that the page can read them.
- The first page address answers with a page that moves on by itself, so that the strict cookie works.
- yt-dlp also gets `--no-cache-dir`, `--no-progress` and the place of ffmpeg. Proxy settings are kept from it.
- The icon goes into the application menu, not onto the desktop.
- ffmpeg and xclip versions are not checked by `setup`.

## Not tested, and gaps

- Not tested here: a real download, a real voice.
- Not run for real: `setup`, the icon, the clipboard, the timer after the computer was off.
- A short link that TikTok answers in a form outside the sheet's table is refused.
- `www.` and plain links to one video count as two reels.
- After a Node update, `setup` must run again, or the icon stops working.
- If the command is killed by force, its download can run on for a while.
- Points can be cut where the transcript program cuts its lines.

## Undo

Drop the one private commit. Nothing was installed on the computer.

## Luisfe checks

The four actions under "Your decision" in the [sheet](../steps/r1-take-in.md#your-decision). The first real download needs a separate yes.
