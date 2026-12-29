# Step 01 · Service and owner sign-in

*`D` is `agents/builder/outputs/orchestration/takemix`. Commands and short file names on this sheet are relative to the app folder, [`D/04_execute/mytake/`](../mytake/AGENTS.md). Test IDs keep their earlier `S` prefix.*

**Goal.** Give the server its database, its level check and a private sign-in for Luisfe.

**You will be able to:** Make a sign-in key, sign in on the computer and see that you are the owner.

## Reads

[the contract](../../02_contract/mytake-contract.md), [the build reference](reference.md), this sheet, `package.json`, `vitest.config.ts`, `src/index.ts`, `wrangler.jsonc`, `tsconfig.json`, `public/index.html`, `public/style.css`, `config/site.json`, `scripts/fixtures-server.mjs` and `test/fixtures/` (step 00).

## Steps

Do Part A first, then Part B.

### Part A: command standard

A1. Run `npm version 0.1.0 --no-git-tag-version`. It sets the version in `package.json` and `package-lock.json`. Then set the `test` script to `WRANGLER_SEND_METRICS=false CLOUDFLARE_CF_FETCH_ENABLED=false vitest run && node --test scripts/*.test.mjs`.
A2. Write `scripts/axi.test.mjs` first (S01-T12, S01-T13) and see it fail with `node --test scripts/axi.test.mjs`. Then create `scripts/lib/axi.mjs`, which follows [Script commands](reference.md#script-commands) with `node:` modules only:
    - `toon(object)` returns TOON text. A string, number, boolean or null is `key: value`. A list of plain values is `key[2]: a,b`. A list of flat objects with the same keys is `key[2]{a,b}:` followed by one row each, indented two spaces. An empty list is `key[0]:`. Quote a string that is empty, has outer spaces, starts with `-`, reads as a number, `true`, `false` or `null`, or holds a comma, colon, quote, backslash, bracket, brace or line break, and escape `\\`, `\"`, `\n`, `\r` and `\t`. Nested objects and other control characters throw.
    - `runCli({url, name, help, options, maxArgs, timeoutMs}, main)` runs `main({values, args})` only when Node started the file at `url`, not on import, that is when `realpathSync(process.argv[1]) === fileURLToPath(url)`. `options` is the form `parseArgs` from `node:util` takes, with `strict` on. `runCli` adds `--help` and `--version` to them. `--help` prints the text `help` as it is, not TOON. The version is read from `package.json`. `maxArgs` is how many plain arguments the command takes and defaults to 0: set `allowPositionals` and count them. It prints what `main` returns with `toon`, and prints nothing when `main` returns `undefined`. It prints a thrown error as `error:` and `help:` lines. An unknown or extra argument exits 2 and is named. Other errors exit 1. A `timeoutMs` of null means no limit, else it exits 1 when the time passes. Set `process.exitCode` instead of cutting the output off. Only the time limit ends the process itself, after its message is written.
    - `UsageError`, which `main` throws for exit 2.
A3. Write `scripts/fixtures-server.test.mjs` (S01-T14 to T17) and see it fail. Then move `scripts/fixtures-server.mjs` onto `runCli` with `timeoutMs` null. It serves the same files at the same address. It prints `listening: "http://127.0.0.1:8788"` only once it listens, and a busy port exits 1. A request target that `new URL` cannot parse (for example `//[`) gets 404 and the server keeps running. If a test needs the server running, start it with `node`, not `npm`.
A4. Run `npm test`. Expected: it passes, with the tests of step 00.

### Part B: service and sign-in

1. Create `migrations/0001_sign_in.sql`:

```sql
CREATE TABLE owner_auth (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  key_hash TEXT NOT NULL,
  created_at INTEGER NOT NULL
);
CREATE TABLE sessions (
  id_hash TEXT PRIMARY KEY,
  kind TEXT NOT NULL CHECK (kind IN ('owner','buyer')),
  user_id TEXT,
  created_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL
);
CREATE TABLE rate_limits (
  key TEXT PRIMARY KEY,
  window_start INTEGER NOT NULL,
  count INTEGER NOT NULL
);
CREATE TABLE settings (
  name TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at INTEGER NOT NULL
);
```

2. In `vitest.config.ts` use `defineConfig(async () => ...)`, call `readD1Migrations("./migrations")`, imported from `@cloudflare/vitest-plugin`, pass it to `cloudflareTest` as `miniflare: { bindings: { TEST_MIGRATIONS, ALPHA_ONLY: "true" } }` and add `setupFiles: ["./test/setup.js"]`. `test/setup.js` calls `applyD1Migrations(env.DB, env.TEST_MIGRATIONS)`, importing from `cloudflare:test` and `env` from `cloudflare:workers`.
3. Write the tests below. Then write the code.
4. `src/http.ts`: `json(data, status)`, `error(code, status)`, `readJson(request, maxBytes)` (check the real body size, not only the header; too large gives 413 `too_large`, bad JSON gives 400 `bad_json`; the limit is 32 KiB), `sameOrigin(request)` (true when the `Origin` header exists and `new URL(origin).host === new URL(request.url).host`), `sha256Hex(text)`, `randomId(bytes)` (base64url from `crypto.getRandomValues`).
5. `src/access.ts`: `LEVELS`, `FEATURES` exactly as in the [build reference table](reference.md#features-and-levels), `allows(level, feature, site)`. When `site.alpha_only` is true, `capture` and `publish` need `owner`. An unknown level or feature is refused. `siteFor(env)` returns `config/site.json` with `alpha_only` true when the file says so or `env.ALPHA_ONLY` is `"true"`, so the variable can only make it stricter. Every server check uses `siteFor`. Tests set it, so they do not depend on the file. `src/bindings.d.ts` declares `interface Env { ALPHA_ONLY?: string }`.
6. `src/limits.ts`: `hit(db, key, max, windowSeconds)` adds one and returns false when the window already holds `max`. `peek(db, key, max, windowSeconds)` checks without adding. `callerKey(request)` returns SHA-256 of the `CF-Connecting-IP` header, or of `local`.
7. `src/auth.ts`: `login(request, env)`, `logout(request, env)`, `currentUser(request, env)` returning `{level, userId}` (`free` when no valid session), `sessionCookie(value, hostname, maxAge)`. Cookie name `mytake_session`, `HttpOnly; SameSite=Lax; Path=/; Max-Age=2592000`, plus `Secure` unless hostname is `localhost` or `127.0.0.1`. Store only the SHA-256 of the cookie value. Compare hashes without stopping at the first difference.
8. Login order: check origin, then `peek` the failed count (429), then compare. Only a wrong key calls `hit`. A new login deletes expired sessions.
9. Routes: `POST /api/login` with `{"key": "..."}`, `POST /api/logout`, `GET /api/me` returning `{"level": "...", "signed_in": true or false}`. Add the origin rule once in the router for every `POST`, `PUT` and `DELETE`.
10. `scripts/owner-key.mjs`: export `makeKey()` (32 random bytes, base64url) and `buildSql(hashHex, now)` which replaces row 1 of `owner_auth` and deletes owner sessions. Run directly with `--local`, it calls `npx wrangler d1 execute DB --local --command "<sql>"` and then prints the key once: `main` writes it itself and returns nothing. Use `runCli` with a 60 second limit, also on the `wrangler` call. With no argument it shows its home view and changes nothing. Send the output of `wrangler` to stderr, and print the key, alone on its own line, only after `wrangler` exits 0, else exit 1. The SQL holds only the hash.
11. `package.json`: add `"owner-key": "node scripts/owner-key.mjs"`. The `test` script stays as step A1 set it.
12. Page: a sign-in form (password field, button) and a sign-out button. `app.js` asks `GET /api/me`. If that fails, hide both. Words live in `public/strings.js` in English and Spanish.
13. `public/_headers`: for `/*` set `Content-Security-Policy: default-src 'self'; img-src 'self' blob: data:; media-src 'self' blob:; connect-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'; object-src 'none'`, `X-Content-Type-Options: nosniff` and `Referrer-Policy: same-origin`. Do not use `no-referrer`, because forms would then send `Origin: null`.
14. `src/plus.ts`: `serveStatic(request, env, user, site)` answers `GET /plus/*`. Paths starting `/plus/looks` need `all_looks`, `/plus/editor.js` needs `page_edit`, `/plus/voices.js` needs `voices`, everything else needs `admin`. Allowed calls return `env.ASSETS.fetch(request)`, others 403. Create `public/plus/index.json` as `{}` so there is one file to test.
15. LUISFE: run `npm run migrate`, `npm run owner-key -- --local`, `npm run dev`, and sign in.

### Stop if

- A test would need the real key.
- `npm run migrate` asks for a Cloudflare account.

## Writes

- The code under [Code goes here](#code-goes-here).
- `D/04_execute/receipts/step-01.md` in the [receipt format](reference.md#receipt-format). Add: the migration output. Never write the key or any part of it.
- `D/STATUS.md`: this step's row and the Now table. Never a line under Decisions.
- Commit message: `MyTake step 01: database, levels and owner sign-in`

## Code goes here

Change only these files. A file the step needs that is not listed means STOP.

Part A: `D/04_execute/mytake/package.json`, `D/04_execute/mytake/package-lock.json`, `D/04_execute/mytake/scripts/lib/axi.mjs`, `D/04_execute/mytake/scripts/axi.test.mjs`, `D/04_execute/mytake/scripts/fixtures-server.mjs`, `D/04_execute/mytake/scripts/fixtures-server.test.mjs`.

Part B: `D/04_execute/mytake/migrations/0001_sign_in.sql`, `D/04_execute/mytake/src/index.ts`, `D/04_execute/mytake/src/http.ts`, `D/04_execute/mytake/src/access.ts`, `D/04_execute/mytake/src/auth.ts`, `D/04_execute/mytake/src/limits.ts`, `D/04_execute/mytake/src/plus.ts`, `D/04_execute/mytake/src/bindings.d.ts`, `D/04_execute/mytake/public/plus/index.json`, `D/04_execute/mytake/test/server/plus.test.js`, `D/04_execute/mytake/scripts/owner-key.mjs`, `D/04_execute/mytake/scripts/owner-key.test.mjs`, `D/04_execute/mytake/public/index.html`, `D/04_execute/mytake/public/app.js`, `D/04_execute/mytake/public/strings.js`, `D/04_execute/mytake/public/style.css`, `D/04_execute/mytake/public/_headers`, `D/04_execute/mytake/vitest.config.ts`, `D/04_execute/mytake/package.json`, `D/04_execute/mytake/test/setup.js`, `D/04_execute/mytake/test/server/auth.test.js`, `D/04_execute/mytake/test/server/access.test.js`.

## Done when

- S01-T1: a right key returns 200, a cookie with `HttpOnly` and `SameSite=Lax`, and `GET /api/me` then says `owner`.
- S01-T2: a wrong key returns 401 `wrong_key` (refusal).
- S01-T3: the sixth wrong key in 15 minutes returns 429 `too_many_tries` (refusal).
- S01-T4: a `POST` with another origin, or none, returns 403 `bad_origin` (refusal).
- S01-T5: a cookie for `http://phone.example.ts.net` has `Secure`, and one for `localhost` does not.
- S01-T6: after logout or after expiry the old cookie is `free`.
- S01-T7: `allows` follows the level order, and with `alpha_only` a `free` caller may not `capture`.
- S01-T8: `buildSql` contains the hash and never the key.
- S01-T9, in `test/server/plus.test.js`: `/plus/index.json` is 200 for the owner and 403 with no session (refusal).
- S01-T10: a login body that is not JSON gets 400 `bad_json`, and one over 32 KiB gets 413 `too_large` (refusal).
- S01-T11, in `scripts/owner-key.test.mjs`: `--help` and `--version` exit 0, and `--bogus` and `--local --bogus` exit 2 without running `wrangler` (refusal). No test runs it with `--local` or `--remote` alone.
- S01-T12, in `scripts/axi.test.mjs`: `toon` gives the exact text for a flat object, a table and an empty list, quotes a comma and a number-like string, and throws on a nested object (refusal).
- S01-T13, in `scripts/axi.test.mjs`: a command made for the test exits 1 with `error:` when its `main` throws, and exits 1 when its time limit passes (refusal).
- S01-T14, in `scripts/fixtures-server.test.mjs`: `--help` and `--version` exit 0 and start no server.
- S01-T15: `--bogus` and an extra argument exit 2 and the message names it (refusal).
- S01-T16: with port 8788 busy it exits 1 and prints no `listening` line (refusal). The test holds the port itself. If something else already holds it, that counts as busy and the test goes on.
- S01-T17, in `scripts/fixtures-server.test.mjs`: start the server with `node`, send the path `//[` with `http.get` and expect 404, then `/article.html` gives 200. The test then kills the server (refusal). If port 8788 is already busy, STOP.

**Allowed case:** the right key returns 200 and `GET /api/me` says `owner` (S01-T1).

**Refusal case:** a wrong key returns 401 `wrong_key` (S01-T2).

**Commands:** in `D/04_execute/mytake/`, `npm test` and `npm run check` pass, and the receipt shows their real output.

**Check by hand on phone or desktop:** On the desktop: sign in, reload, still signed in. Sign out. Type a wrong key and see the refusal.

## Your decision

Only Luisfe does these:

At the end: run `npm run migrate`, then `npm run owner-key -- --local` in their own terminal and keep the key in a password manager. The key is shown once. OpenCode never runs that command.

Then, after the pull request and its independent review, Luisfe answers `approve`, `revise` or `hold`. Merging approves this one step only. It moves no Builder stage. The answer is recorded under Decisions on the [status page](../../STATUS.md).
