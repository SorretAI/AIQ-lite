# MyTake · Bugs

Luisfe writes a row on `master`. IDs are B001, B002 and so on. Status is `open`, `fixed` (the fix is in a branch; `fixed, awaiting merge` until Luisfe merges it) or `closed` (Luisfe merged it and checked it). Bugs found by a reviewer are written here too.

| id | step | what I did | what happened | expected | status |
|---|---|---|---|---|---|
| B001 | 00 | Review of step 00: sent the path `//[` to the fixtures server | `new URL` throws and the server crashes | 404 and the server keeps running | fixed, awaiting merge (step 01, test S01-T17) |
| B002 | 01 | Review of step 01: sent 30 wrong keys in parallel | All answered 401, none 429. The count is read and written in separate statements (`src/auth.ts` lines 44 and 58, `src/limits.ts` lines 16 to 21) | Five 401, then 429. Count in one SQL statement before comparing | fixed, awaiting merge (step 02, test S02-T1) |
| B003 | 01 | Review of step 01: measured the sign-in controls | 21 px high with 13 px text (`public/style.css`) | At least 44 px high with 16 px text | fixed, awaiting merge (step 02, test S02-T7) |
| B004 | 01 | Code check, 29 December: read `callerKey` (`src/limits.ts`) | A caller can send a made-up `CF-Connecting-IP` header and start a new count | One count for all until the header is checked online | fixed, awaiting merge (step 02, test S02-T3) |
| B005 | 01 | Code check, 29 December: read `public/app.js` | After sign in or out the focused control is hidden and focus is not moved | Focus on the new content | fixed, awaiting merge (step 02, test S02-T8) |
| B006 | 01 | Code check, 29 December: read `src/index.ts` | An unexpected error is thrown on, not answered as JSON | 500 `{"error":"failed"}` | fixed, awaiting merge (step 02, test S02-T5) |
| B007 | 01 | Code check, 29 December: read `scripts/owner-key.mjs` | It runs `npx`, which can download a package | The installed `node_modules/.bin/wrangler` | fixed, awaiting merge (step 02, test S02-T9) |
| B008 | 02 | Review of step 02: shared twice quickly into two windows | The second window gets nothing and says the share was lost | Each window gets its own share, or the second keeps its older item | open, minor |
| B009 | 02 | Review of step 02: pressed "Try again" after the connection came back; also signing in or out while it drops | Focus stays on a control that is now hidden | Focus moves to the key box, the heading or "Try again" | open, minor |
| B010 | 02 | Review of step 02: read `public/index.html` and `scripts/app.test.mjs` | "Sign in to see what you shared" may not be read aloud; the tests would not notice if the whole signed-in part were hidden after a lost share | Announced; a test for it | open, minor |

## To verify

The limits tell callers apart by the `CF-Connecting-IP` header. Whether it can be trusted online is unverified until step 02 puts the app online and checks it.

The fix details and test IDs for B002 to B007 are in the [archived step 02 sheet](../archive/04_execute/steps/02-capture.md#fix-first-small-changes-to-step-01), to be carried into the new sheet.

## Fix loop

1. One bug at a time. Claude starts OpenCode with the [repair prompt](../03_resolve/opencode-prompt.md#repair-prompt), in the MyTake workspace.
2. OpenCode writes a failing test first and shows that it fails. Then it fixes the code and shows that all tests pass.
3. Never change an old test to hide the bug. If the old test is wrong, say so and stop.
4. Claude runs the tests again, commits with `jj` and has a different agent review it.
5. Claude sets the row to `fixed`. After Luisfe's yes, Claude pushes and opens the pull request. Luisfe checks it and merges.
