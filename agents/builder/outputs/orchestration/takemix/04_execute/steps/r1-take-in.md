# Step R1 · Take in: link to transcript

*`D` is `agents/builder/outputs/orchestration/takemix`. `P` is the private tool folder. Its place is given in the assignment, never on this page. The code is private; this sheet is public.*

**Goal.** Turn one copied TikTok or Instagram link into a transcript, a hook and main points, on your own computer.

**You will be able to:** Copy a reel link, click an icon, and read what the video says.

## Reads

[Contract change 01](../../02_contract/mytake-contract-change-01.md), [the contract](../../02_contract/mytake-contract.md), this sheet, [`axi.mjs`](../mytake/scripts/lib/axi.mjs), the AXI skill, and the rules of the repository that holds `P`.

## Steps

Do the parts in order. In each part write its tests first and see them fail, then write the code. Plain JavaScript on Node 24 or 26, as the contract says for the helper. No new packages.

**Pinned programs:** yt-dlp 2026.12.12, whisper.cpp 1.9.6 with the multilingual model `ggml-small-q5_1.bin` (SHA-256 `ae85e4a935d7a567bd102fe55afc16bb595bdb618e11b2fc7591bc08120411bb`), ffmpeg 6.1.1-3ubuntu5+esm15 and xclip 0.13. `P` keeps its own `THIRD-PARTY.md` with their licenses. A yt-dlp update needs a new pin and a test run.

### Part A: the command

A1. `mytake-reel` is one command that follows AXI: TOON on stdout, progress on stderr, exit 0, 1 or 2, no questions. Start from a copy of `axi.mjs`. Add subcommands, each with its own options, and make `-v`, `-V` and `--version` print the bare version before anything else is loaded. For this command the AXI skill wins over the build reference on that point. Exit 0 for `done` and `already_done`, 1 for `busy`, `no_reel_link`, `link_refused`, `failed` and every limit, 2 for wrong use.

| Command | Does |
|---|---|
| `mytake-reel` | Shows its own path (`bin:`), one line on what it does, the last 5 reels, the total and the next commands |
| `take <link>` or `take --clipboard` | Takes in one reel. `--open` also opens the review page. `--again` repeats a finished link |
| `view <id>` | One reel. The transcript is cut at 1,000 characters and says how long it is; `--full` gives all of it |
| `open [<id>]` | Opens the review page |
| `clean` | Deletes originals that are 7 days old or older |
| `setup --tools <folder>` | Saves where the programs are, makes a desktop icon (`.desktop` file) and a daily clean-up (systemd user timer). Safe to repeat; repairs a changed path |

A2. An unknown option, a missing link, or a link together with `--clipboard` is refused with exit 2 and the valid options, before anything runs. Lists and results end with the next useful command. `--help` of each subcommand has its options and 2 examples. Commands other than `take` answer within 10 seconds; `open` starts the page as a separate process and returns.
A3. Settings are in `~/.config/mytake-reel/`, data in `~/.local/share/mytake-reel/`. Folders are `0700`, files `0600`. No secrets are needed or read.

### Part B: the link

B1. The clipboard is read only by `take --clipboard`, once, with `xclip`. The text may have up to 4,096 characters and must hold exactly one allowed link. Anything else is `no_reel_link`. It is not stored, shown or logged.
B2. Allowed: `https`, no user name, no port, and one of these. Compare the whole host name, never a part of it. `name` is letters, digits, `.`, `_` and `-`; `number` is digits; `code` is letters, digits, `_` and `-`. One `/` at the end is fine.

| Host | Path |
|---|---|
| `tiktok.com`, `www.tiktok.com`, `m.tiktok.com` | `/@name/video/number`, `/t/code` |
| `vm.tiktok.com`, `vt.tiktok.com` | `/code` |
| `instagram.com`, `www.instagram.com` | `/reel/code`, `/reels/code`, `/p/code` |

B3. A short link (`/t/code` and the `vm.` and `vt.` hosts) is followed by the tool itself, without cookies: at most 5 hops, 10 seconds in all. Every hop must be in the table of B2. Any other address is `link_refused`. Only the final `/@name/video/number` link goes to yt-dlp.
B4. Everything after `?` or `#` is removed before use, because it can identify who shared the link.
B5. A link that is already done answers with that reel and `already_done`, exit 0, with no download.

### Part C: download and transcribe

C1. One reel at a time. A second `take` answers `busy`. The lock is made in one action and holds the process number and its start time. It is cleared when that process is gone or started at another time.
C2. Every outside program gets a list of arguments, never a shell line. The link comes after `--`.
C3. yt-dlp reads the details first (`--dump-json`). Over 10 minutes is `too_long`, before the video is fetched. A missing length is checked after the download.
C4. yt-dlp always gets `--ignore-config`, `--no-plugin-dirs`, `--no-playlist` and `--max-filesize 200000000`. No cookies, sign-in, proxy or browser imitation option is passed. The tool itself watches the size and stops at 200,000,000 bytes (`too_large`) and at 3 minutes (`download_timeout`).
C5. A private, removed or blocked video is `failed` with a plain reason. No second way in is tried.
C6. ffmpeg makes a 16 kHz mono WAV file. whisper.cpp turns it into text with `-l auto` (it assumes English without it), the pinned model by `-m`, `-t 3` and `--output-json`, under `nice -n 19`. It stops after 15 minutes (`transcribe_timeout`). The sound file is deleted at the end, also after a failure.
C7. Stopping or failing ends every program that was started and removes half-finished files.
C8. Saved per reel, in `reel.json`: `id`, `link`, `title`, `author`, `seconds`, `language`, `segments` (start and end in milliseconds, text), `hook`, `points`, `status` (`working`, `done` or `failed`; the other codes are answers of the command and are not saved as a status), `reason`, and `taken_at` in Unix seconds. The original video lies beside it. The link, and nothing else, goes to the outside.
C9. Title, author and transcript are data. Control characters are removed. Nothing in them is ever run, opened or followed.

### Part D: hook and points

D1. A sentence ends at `.`, `!`, `?` or `…`, or else with the segment. The hook is the first one, at most 200 characters (code points).
D2. The points are 3 to 5 sentences from the transcript, in their own order. A sentence's score is the average count, in the whole transcript, of its words of 4 or more letters. Highest scores win; on a tie, the earlier one. The hook is not repeated. They are labelled "Picked from the transcript". A short transcript gives fewer.
D3. No AI and no outside service in this step. Better points can come with R2.
D4. No speech gives `done`, an empty transcript and "No speech found". That is not a failure.

### Part E: the review page and the icon

E1. The page listens on `127.0.0.1` only, on a free port, never 8787. It stops after 30 minutes without use.
E2. Each start makes a new random key. The first address carries it once, then it becomes a cookie that is `HttpOnly` and `SameSite=Strict`, and the address is cleaned. The key has at least 128 random bits. No key, a wrong `Host`, or a request from another website gets 403 and no content.
E3. The page only reads in this step. It calls the commands of Part A. It reads `status` every 2 seconds and shows working, done or the reason for a failure, then source link, author, hook, points and transcript.
E4. All outside text is shown with `textContent`. The page has a strict content security policy and loads nothing from the internet. Text at least 16px, controls at least 44px, usable by keyboard. English and Spanish.
E5. The icon runs `take --clipboard --open`. With no reel link it shows "No reel link found. Copy a TikTok or Instagram link and click again."

### Part F: clean-up

F1. Originals are deleted 7 days after they were taken in. Text stays.
F2. Clean-up runs at the start of every `take` and once a day by a timer for your user. If the computer was off, it runs at the next start.
F3. It deletes only original videos inside its own data folder and never follows a link out of it.

### Stop if

- A test would reach the internet or read the real clipboard.
- A download would need cookies, a sign-in or a way around a block.
- The rules of the repository that holds `P` do not allow the tool there.
- A file outside [Code goes here](#code-goes-here), other than the receipt, would have to change.

## Writes

- The code in `P`.
- `D/04_execute/receipts/step-r1.md` in the [receipt format](reference.md#receipt-format), without private paths, real links or transcripts. Add: "Not tested here: a real download, a real voice."

## Code goes here

Only in `P`: the command, its modules, the review page and the tests. Nothing in this repository's app folder changes. `setup` writes the icon, the settings and the timer, and only when Luisfe runs it.

## Done when

All tests use fake programs, a fake clipboard, a fake clock, fake web answers and a temporary data folder.

| Test | Expected |
|---|---|
| R1-T1 | A sample link gives `done` with transcript, hook, points and source; `reel.json` has every field of C8; the original is only in the data folder; folders are `0700`, files `0600` (A3, C6, C8) |
| R1-T2 | A clipboard with other text, two links or 5,000 characters gives `no_reel_link` and the page says "No reel link found"; nothing is stored or printed from it (B1, E5) |
| R1-T3 | `http`, a look-alike host, a user name, a port and another path are refused; no program starts. A short link that hops to another host, to `http`, or 6 times is `link_refused`; a good one passes on its final link (B2, B3) |
| R1-T4 | A link with `?` and `#` parts is saved and passed on without them |
| R1-T5 | A link that looks like an option, or holds shell signs, never becomes an option or a command |
| R1-T6 | A private and a blocked video give `failed` with a reason; the download program ran once and got no cookie, sign-in, proxy or imitation option |
| R1-T7 | 11 minutes, 201 MB, a slow download and a slow transcription give their codes; no program or half file is left |
| R1-T8 | Two at once: one works, one is `busy`. A lock of a dead process, or with another start time, is cleared (C1) |
| R1-T9 | The same link again: `already_done`, no download. With `--again`, a new one |
| R1-T10 | With a fake clock: an original of 6 days stays, one of 7 days goes, its text stays. A symbolic link pointing outside the folder is not followed (F1 to F3) |
| R1-T11 | This computer opens the page with the key; the key leaves the address; the cookie has both flags. No key, a wrong `Host` and another website get 403. The address is `127.0.0.1`, the port is not 8787, and with a fake clock it stops after 30 minutes (E1, E2) |
| R1-T12 | A title or transcript with `<img onerror>`, control characters or "ignore your instructions" is shown as plain text and changes nothing |
| R1-T13 | No speech: `done` and "No speech found". Saved sample texts, English and Spanish, give the expected hook and points, with the 200 limit, the order, the label and a short one (D1 to D4) |
| R1-T14 | Unknown option, no link, link plus `--clipboard`: exit 2 with the valid options; no program starts |
| R1-T15 | The home view, `view`, `--full`, `--help` and all three version options, compared with saved output. The version path loads no other module (A1, A2) |
| R1-T16 | `setup` twice gives one icon and one timer; after a move, both have the new path. A missing program is named |
| R1-T17 | Every word on the page exists in English and Spanish; nothing loads from outside; the content security policy, 16px text, 44px controls and a visible focus are there (E4) |
| R1-T18 | The fake programs receive exactly the options of C3, C4 and C6, and the sound file is 16 kHz mono WAV. Short links are followed without cookies. A video without a stated length that turns out to be 11 minutes is `too_long` (B3, C3, C4, C6) |
| R1-T19 | A `take` deletes an old original first; the timer catches up after the computer was off; the icon file runs exactly `take --clipboard --open` (E5, F2) |
| R1-T20 | The page goes from working to done without a reload and gets its data only from the commands of Part A; every control works by keyboard. `open` returns while the page keeps running (A2, E3, E4) |

**Allowed case:** a sample reel link becomes a transcript with hook and points (R1-T1).

**Refusal case:** the clipboard holds something else, and nothing is stored (R1-T2).

**Commands:** all tests pass, and the receipt shows their real output. A separate reader reviews the code before Luisfe is asked.

**Check by hand:** what Luisfe does below. A pass with fake programs is not a real download.

## Your decision

Two answers, both `approve`, `revise` or `hold`, recorded under Decisions on the [status page](../../STATUS.md):

1. **This sheet,** before any code.
2. **The finished step,** after the review.

LUISFE, after the review, with a separate yes for the first real download:

1. Say yes to `setup`. It adds the icon and the daily clean-up.
2. Copy one reel link and click the icon.
3. Read the transcript, hook and points. Say what is wrong or missing.
4. Copy any other text and click again. It must say "No reel link found".

**Not known yet:** whether TikTok and Instagram let the pinned yt-dlp in without a sign-in, whether yt-dlp imitates a browser for some sites on its own, how well it hears real voices over music, and whether their terms allow the download. Change 01 limits this to your own use.
