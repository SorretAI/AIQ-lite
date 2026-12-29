# Step R1b · "Use this" starts R1

*`D` is `agents/builder/outputs/orchestration/takemix`. `P` is the private tool folder; its place is given in the assignment, never on this page.*

**Goal.** Connect the "Use this" button to R1 on this computer.

## Reads

[Contract change 02](../../02_contract/mytake-contract-change-02.md), this sheet, `P/CONTEXT.md` and the files named under Writes.

## Steps

Tests first in each part. No new packages.

### Part A: the helper, in `P`

A1. `take ... --json` prints one JSON line `{"status","id","reason_code"}` instead of TOON. Exit codes stay.
A2. `setup --tools <folder> --programs-only` does the same checks and saves the settings. It writes no icon and no unit, and does not call `systemctl`.
A3. `mytake-reel serve` listens on `127.0.0.1:8791` in the foreground until SIGINT, SIGTERM or SIGHUP, and prints its address once as TOON. A stop also stops a running take. If the helper already runs there: `already_running`, exit 0. If something else has the port: an error, exit 1.
A4. Every request needs exactly the Host `127.0.0.1:8791` and the header `X-MyTake: 1`, and must have no `Origin` and no `Sec-Fetch-Site`. Otherwise 403. It never sends CORS headers. Only `/reel` exists; bodies over 32 KB are refused.
A5. The server only calls the commands (`take <link> --json`, `view <id> --full --json`):

| Call | Answer |
|---|---|
| `POST /reel` with `{"text"}` | `no_reel_link` (rule of `linkFromClipboard`), `busy`, or `working` |
| `GET /reel` | `none`, `working`, `{"status":"done","reel":{...}}`, or `{"status":"failed","reason_code"}`, always about the last link sent |

`already_done` is answered as `done`. A limit such as `too_long` is answered as `failed` with that code.

### Part B: the app route

B1. `GET` and `POST /api/reel`, in a new `src/reel.ts`. First: host name `localhost` or `127.0.0.1`, else 404 `not_found`. Then: owner, else 403 `forbidden`. `POST` keeps the same-origin check. `text` must be a string of 1 to 4,096 characters, else 400 `bad_text`.
B2. It calls `http://127.0.0.1:8791/reel` with `X-MyTake: 1`, no redirects, at most 10 seconds, and passes on the JSON. No answer: 503 `helper_off`.

### Part C: the page

C1. "Use this" does what it does now, then sends the text. While working: the button is off and one line says it can take a few minutes. The page asks again every 2 seconds.
C2. Done: title, author, hook, points and transcript, labelled as R1's `label` says. `textContent` only. An empty transcript says "No speech found".
C3. Every refusal and failure has one plain line, in English and Spanish. After a reload the last result comes back. Sign out and Clear hide it and stop the asking.
C4. When the route answers 404, the button behaves as before this step.
C5. A new file is added to the offline list and the cache version goes up.

## Writes

`P`: `lib/`, `test/`, `testkit/`, `CONTEXT.md`. App: `src/index.ts`, `src/reel.ts`, `public/` (`index.html`, `app.js`, `reel.js`, `strings.js`, `style.css`, `sw.js`, `sw-route.js`), and their tests in `test/` and `scripts/`.

## Done when

Every check in change 02 has a passing test with fakes, all earlier tests still pass, and `npm run check` is clean. Then one real download.

## Your decision

Covered by Luisfe's yes of 29 December for the build and one real download. The finished step still needs `approve`, `revise` or `hold`.
