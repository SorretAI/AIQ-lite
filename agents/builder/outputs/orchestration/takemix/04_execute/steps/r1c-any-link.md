# Step R1c · Any link in

*`D` is `agents/builder/outputs/orchestration/takemix`. `P` is the private tool folder; its place is given in the assignment, never on this page.*

**Goal.** Share a link from any app, press "Use this", and MyTake says what it is and pulls its information.

**Approved** by Luisfe on 29 December 2026, with [contract change 03](../../02_contract/mytake-contract-change-03.md).

## Reads

Change 03, this sheet, `P/CONTEXT.md` and the files named under Writes. Writers load ponytail and AXI.

## Steps

Tests first in each part. One writer at a time: part A, then B, then C.

### Part A: read any link, in `P`

A1. `linkFromText` returns the first `http` or `https` link in a text, without the punctuation after it. `linkFromClipboard` keeps its strict rule for the icon.
A2. One function, `safeGet`, opens every web page. It allows `http` and `https` on ports 80 and 443 only, and no user name or password in the link. It looks up the address, refuses it if any answer is not a public one (IPv4 and IPv6, also IPv4 written inside IPv6), and connects to the address it checked, so a second lookup cannot change it. Redirects are followed by hand, at most 5, each checked again. No cookies. 5 seconds for each answer. It stops reading at 1 MiB and reads HTML only.
A3. `readPage` takes the HTML and gives `kind`, `title`, `author`, `site`, `date`, `picture` (link only) and `text`. It reads JSON-LD first, then `og:` and `article:` tags, then `<title>`, `<article>` and `<main>`. Missing stays empty.
A4. `kind` from what the page says: `NewsArticle` and its subtypes are `news`; `BlogPosting` is `blog`; `VideoObject` or `og:type` `video.*` is `video`; anything else is `page`. No guessing from words in the address.
A5. Video sites go to yt-dlp first: TikTok, Instagram, Facebook, X and YouTube, by exact host name. yt-dlp is never started for another host. A shared short link of these sites is followed with the `safeGet` rules first. Portrait video is `reel`, the rest is `video`. No video found: `readPage`, with `kind` `post`.
A6. Over 10 minutes: save the details, no download, `note` `too_long_for_transcript`, status `done`.
A7. A sign-in wall is `sign_in_needed`, with what was found kept. No second way is tried.
A8. `take <link>` accepts all of this. `take <link> --text-stdin` saves pasted text for a link that needed a sign-in. Output is TOON, or one JSON line with `--json`. Exit codes stay. Unknown options are refused with the valid ones listed.
A9. `reel.json` gets `kind`, `site`, `date`, `picture`, `text` and `note`. Old files without them still open.

### Part B: the app route

B1. `POST /api/reel` also takes `{"text","pasted"}`; `pasted` is at most 20,000 characters. Owner, host and same-origin checks stay as they are.
B2. The helper's codes `no_link`, `address_refused`, `page_timeout`, `not_a_page` and `sign_in_needed` pass through.

### Part C: the page

C1. The first line of the result says the kind and the site: "News · example.com".
C2. Then title, author, date, text or transcript, and for videos the hook and points. Empty fields say "not given". `textContent` only. The picture is a link, not loaded by itself.
C3. `sign_in_needed` shows one plain line and a box to paste the text, with a "Save text" button.
C4. Progress stands right under the button that was pressed, visible on a 320 px wide phone without scrolling.
C5. Every code has one plain line in English and Spanish. The cache version goes up.

## Writes

`P`: `lib/`, `test/`, `testkit/`, `CONTEXT.md`. App: `src/reel.ts`, `public/` (`index.html`, `app.js`, `reel.js`, `strings.js`, `style.css`, `sw.js`), and their tests in `test/` and `scripts/`. A new package only if Luisfe says yes to it by name.

## Stop and ask

- A site would need cookies, a sign-in or a way around a block.
- An address check cannot be tied to the connection.
- An earlier test has to be changed to pass.

## Done when

Every check in change 03 has a passing test with fakes, all earlier tests still pass, and `npm run check` is clean. A second reader checks `safeGet` on its own. Then Luisfe shares one link of each kind from the phone: news, blog, TikTok, Instagram, Facebook, X and YouTube. The receipt says for each one what came back, including the ones that refused.

## Not in this step

Studying shots, footage permission, your take, the new video, posting, and going without the cable. See [change 04](../../02_contract/mytake-contract-change-04.md).

## Your decision

`approve` on change 03 covers this sheet, the build and those real tries. The finished step needs its own `approve`, `revise` or `hold`.
