# Step 01 receipt

*Copied on 28 December 2026 from MyTake's earlier place. It is history: "stage" in it means "step", its commands ran there, its branch and commit were there, and local paths are replaced by `<app folder>`. The file it calls `src/env.d.ts` is now `src/bindings.d.ts`.*

- **Stage:** 01 · Service and owner sign-in
- **Branch:** `opencode/mytake-stage-01`
- **Commits:** one commit on the branch: `MyTake stage 01: database, levels and owner sign-in`
- **Model:** DeepSeek V4.1 Flash 1214
- **Files added or changed:**
  - Changed: `package.json`, `package-lock.json`, `scripts/fixtures-server.mjs`, `vitest.config.ts`, `src/index.ts`, `public/index.html`
  - Added: `scripts/lib/axi.mjs`, `scripts/axi.test.mjs`, `scripts/fixtures-server.test.mjs`
  - Added: `migrations/0001_sign_in.sql`, `test/setup.js`
  - Added: `src/http.ts`, `src/access.ts`, `src/auth.ts`, `src/limits.ts`, `src/plus.ts`, `src/env.d.ts`
  - Added: `test/server/auth.test.js`, `test/server/access.test.js`, `test/server/plus.test.js`
  - Added: `scripts/owner-key.mjs`, `scripts/owner-key.test.mjs`
  - Added: `public/plus/index.json`, `public/app.js`, `public/strings.js`, `public/_headers`
  - Added: `receipts/stage-01.md`
  - Changed: `STATE.md` (row 01 only)
  - Unchanged: `public/style.css`, `.gitignore`

## Migration output

Not produced by OpenCode: `npm run migrate` is in the LUISFE step and was not run. Luisfe runs it in their terminal and can paste the output here.

## Commands run with real output

`npm version 0.1.0 --no-git-tag-version`:

```text
v0.1.0
```

Initial `node --test scripts/axi.test.mjs` before `scripts/lib/axi.mjs` (expected failure):

```text
✖ S01-T12 toon gives exact text for object, table, list and empty list
✖ S01-T12 toon quotes reserved and unsafe strings and throws on nested objects
✖ S01-T13 command exits 1 with error: when main throws
✖ S01-T13 command exits 1 when time limit passes
ℹ tests 4
ℹ pass 0
ℹ fail 4
```

Initial `node --test scripts/fixtures-server.test.mjs` before moving the fixtures server onto `runCli` (expected failure):

```text
✖ S01-T14 fixtures server --help and --version exit 0 and start no server
✖ S01-T15 fixtures server refuses unknown and extra arguments with exit 2
✔ S01-T16 fixtures server exits 1 when port 8788 is busy and prints no listening line
✖ S01-T17 fixtures server answers bad target with 404 and keeps serving
ℹ tests 5
ℹ pass 1
ℹ fail 3
```

Initial `npm test` after writing Part B tests and before Part B code (expected failure):

```text
FAIL test/server/access.test.js: Cannot find module '../../src/access.ts'
FAIL test/server/auth.test.js: Cannot find module '../../src/auth.ts'
FAIL test/server/plus.test.js > S01-T9: D1_ERROR: Failed to parse body as JSON (test setup using DB.batch with .run() results, fixed in the test before code)
Test Files  3 failed | 1 passed (4)
```

`npm test` final:

```text
> mytake@0.1.0 test
> WRANGLER_SEND_METRICS=false CLOUDFLARE_CF_FETCH_ENABLED=false vitest run && node --test scripts/*.test.mjs


 RUN  v5.1.2 <app folder>


 Test Files  4 passed (4)
      Tests  12 passed (12)
   Start at  16:35:07
   Duration  2.13s (tests 35%, setup 27%, transform 16%, worker 16%, import 7%)

    Isolate  4 workers spawned · ~1.02s startup each (spawn + environment, per file)
             at least ~338ms faster with isolate: false — reuses workers across files instead of one per file

✔ S01-T12 toon gives exact text for object, table, list and empty list (6.707045ms)
✔ S01-T12 toon quotes reserved and unsafe strings and throws on nested objects (0.825992ms)
✔ S01-T13 command exits 1 with error: when main throws (51.748777ms)
✔ S01-T13 command exits 1 when time limit passes (92.04288ms)
✔ S01-T14 fixtures server --help and --version exit 0 and start no server (157.836316ms)
✔ S01-T15 fixtures server refuses unknown and extra arguments with exit 2 (137.400412ms)
✔ S01-T16 fixtures server exits 1 when port 8788 is busy and prints no listening line (73.10038ms)
✔ S01-T17 fixtures server answers bad target with 404 and keeps serving (83.618691ms)
✔ S01-T8 buildSql contains the hash and never the key (2.478118ms)
✔ S01-T11 owner-key --help and --version exit 0 and bad args exit 2 without wrangler (208.730917ms)
ℹ tests 10
ℹ suites 0
ℹ pass 10
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 553.713194
```

`npm run check`:

```text
> mytake@0.1.0 check
> WRANGLER_SEND_METRICS=false WRANGLER_HIDE_BANNER=true wrangler types && tsc --noEmit

Generating project types...

interface __BaseEnv_Env {
	BUCKET: R2Bucket;
	DB: D1Database;
	ASSETS: Fetcher;
}
declare namespace Cloudflare {
	interface GlobalProps {
		mainModule: typeof import("./src/index");
	}
	interface Env extends __BaseEnv_Env {}
}
interface Env extends __BaseEnv_Env {}
declare module "*.md" {
	const value: string;
	export default value;
}
Generating runtime types...

Runtime types generated.

✨ Types written to worker-configuration.d.ts
```

`git status --short --ignored` (before receipt and `STATE.md` update):

```text
 M package-lock.json
 M package.json
 M public/index.html
 M scripts/fixtures-server.mjs
 M src/index.ts
 M vitest.config.ts
?? migrations/
?? public/_headers
?? public/app.js
?? public/plus/
?? public/strings.js
?? scripts/axi.test.mjs
?? scripts/fixtures-server.test.mjs
?? scripts/lib/
?? scripts/owner-key.mjs
?? scripts/owner-key.test.mjs
?? src/access.ts
?? src/auth.ts
?? src/env.d.ts
?? src/http.ts
?? src/limits.ts
?? src/plus.ts
?? test/server/access.test.js
?? test/server/auth.test.js
?? test/server/plus.test.js
?? test/setup.js
!! .jj/
!! .wrangler/
!! node_modules/
!! out/
!! worker-configuration.d.ts
```

## Tests passed by ID

- **S01-T1**: `test/server/auth.test.js`: right key returns 200, `HttpOnly` and `SameSite=Lax` cookie, `/api/me` says owner. Passed.
- **S01-T2**: `test/server/auth.test.js`: wrong key returns 401 `wrong_key`. Passed.
- **S01-T3**: `test/server/auth.test.js`: sixth wrong key in 15 minutes returns 429 `too_many_tries`. Passed.
- **S01-T4**: `test/server/auth.test.js`: POST with another origin or none returns 403 `bad_origin`. Passed.
- **S01-T5**: `test/server/auth.test.js`: cookie has `Secure` for `phone.example.ts.net`, not for `localhost` or `127.0.0.1`. Passed.
- **S01-T6**: `test/server/auth.test.js`: after logout or expiry the old cookie is `free`. Passed.
- **S01-T7**: `test/server/access.test.js`: `allows` follows level order and `alpha_only` blocks free capture. Passed.
- **S01-T8**: `scripts/owner-key.test.mjs`: `buildSql` contains the hash and never the key. Passed.
- **S01-T9**: `test/server/plus.test.js`: `/plus/index.json` is 200 for owner and 403 with no session. Passed.
- **S01-T10**: `test/server/auth.test.js`: bad JSON gets 400 `bad_json`, over 32 KiB gets 413 `too_large`. Passed.
- **S01-T11**: `scripts/owner-key.test.mjs`: help/version exit 0, `--bogus` and `--local --bogus` exit 2 without running wrangler. Passed.
- **S01-T12**: `scripts/axi.test.mjs`: `toon` exact text for object, table, list, empty list, quoting, nested object refusal. Passed.
- **S01-T13**: `scripts/axi.test.mjs`: test command exits 1 on throw with `error:` and exits 1 on time limit. Passed.
- **S01-T14**: `scripts/fixtures-server.test.mjs`: help and version exit 0 and start no server. Passed.
- **S01-T15**: `scripts/fixtures-server.test.mjs`: `--bogus` and extra argument exit 2 and name the argument. Passed.
- **S01-T16**: `scripts/fixtures-server.test.mjs`: busy port 8788 exits 1 and prints no `listening` line. Passed.
- **S01-T17**: `scripts/fixtures-server.test.mjs`: bad target `//[` returns 404, then `/article.html` returns 200. Passed.
- **S00-T1, S00-T2, S00-T3**: `test/server/health.test.js` remain green. Passed.

**Tests not run and why:** Desktop sign-in check is manual (LUISFE). `npm run migrate`, `npm run owner-key -- --local` and `npm run dev` sign-in were not run by OpenCode because stage 01 marks them LUISFE. No automated test was skipped.

## One refusal shown (input and message)

Input: `POST http://localhost/api/login` with `Origin: http://evil.example` and a JSON body. Observed: HTTP 403 with body `{"error":"bad_origin"}` (asserted by S01-T4). Also `POST /api/login` with a wrong key gives HTTP 401 `{"error":"wrong_key"}` (S01-T2), and the sixth wrong key gives HTTP 429 `{"error":"too_many_tries"}` (S01-T3).

## Gaps found

- Migration output is pending Luisfe's `npm run migrate` (LUISFE step, not run here).
- Manual browser sign-in remains for Luisfe.
- No automated test runs `owner-key` with `--local` or `--remote` alone, as the stage forbids it.
- No real sign-in key was created, printed or stored by OpenCode.

## How to undo

Before merge, delete branch `opencode/mytake-stage-01` (`git branch -D opencode/mytake-stage-01`). After merge, revert the single stage commit. `main` was not changed by this run.

## What Luisfe should check

1. Run in the repository root in your own terminal:

```sh
npm run migrate
npm run owner-key -- --local
npm run dev
```

2. Open `http://localhost:8787`, sign in with the key shown once, and keep the key in a password manager.
3. Reload the page and confirm you are still signed in as owner.
4. Press sign out and confirm the sign-in form returns.
5. Type a wrong key and confirm the refusal is shown.
6. Review the branch and merge if it is good.
