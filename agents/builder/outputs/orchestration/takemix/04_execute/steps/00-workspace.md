# Step 00 · Workspace

*`D` is `agents/builder/outputs/orchestration/takemix`. Commands and short file names on this sheet are relative to the app folder, [`D/04_execute/mytake/`](../mytake/AGENTS.md). Test IDs keep their earlier `S` prefix.*

**Goal.** Make an empty project that installs, runs on this computer, passes a first test and answers a health check.

**You will be able to:** Run `npm test`, start the app with `npm run dev` and see a page that says MyTake.

## Reads

[the contract](../../02_contract/mytake-contract.md), [the build reference](reference.md), this sheet and the app folder's `.gitignore`. This step is built. The sheet is kept as its record.

## Steps

1. Run `node -v`. Expected: it starts with `v24.` or `v26.`. Else STOP.
2. Create `package.json` with `"name": "mytake"`, `"private": true`, `"type": "module"`, `"engines": {"node": ">=24"}` and these scripts:

```json
{
  "dev": "WRANGLER_SEND_METRICS=false CLOUDFLARE_CF_FETCH_ENABLED=false WRANGLER_HIDE_BANNER=true wrangler dev --port 8787 --ip 127.0.0.1",
  "test": "WRANGLER_SEND_METRICS=false CLOUDFLARE_CF_FETCH_ENABLED=false vitest run",
  "check": "WRANGLER_SEND_METRICS=false WRANGLER_HIDE_BANNER=true wrangler types && tsc --noEmit",
  "migrate": "CI=1 WRANGLER_SEND_METRICS=false WRANGLER_HIDE_BANNER=true wrangler d1 migrations apply DB --local",
  "fixtures": "node scripts/fixtures-server.mjs"
}
```

3. Run `npm install --save-exact --save-dev wrangler@4.177.0 vitest@5.1.2 @cloudflare/vitest-plugin@1.13.2 typescript@7.1.2`. If npm itself crashes, run `rm -rf node_modules package-lock.json` and run the same command once more. Use `wrangler`, not the newer `cf` tool, even if a message suggests it. A warning that `esbuild` or `workerd` install scripts were not run is harmless. So is a refused or failed check to `workers.cloudflare.com` when there is no internet access.
4. Create `wrangler.jsonc`:

```json
{
  "name": "mytake",
  "main": "src/index.ts",
  "compatibility_date": "2026-12-01",
  "send_metrics": false,
  "assets": { "directory": "./public", "binding": "ASSETS", "run_worker_first": ["/plus/*"] },
  "d1_databases": [{ "binding": "DB", "database_name": "mytake", "migrations_dir": "migrations" }],
  "r2_buckets": [{ "binding": "BUCKET", "bucket_name": "mytake-media" }],
  "rules": [{ "type": "Text", "globs": ["**/*.md"], "fallthrough": true }]
}
```

5. Create `vitest.config.ts`. It imports `cloudflareTest` from `@cloudflare/vitest-plugin` and `defineConfig` from `vitest/config`, sets `plugins: [cloudflareTest({ wrangler: { configPath: "./wrangler.jsonc" } })]` and `test: { include: ["test/**/*.test.js"] }`.
6. Create `tsconfig.json` with `include` `["src", "worker-configuration.d.ts"]` and these `compilerOptions`:

```json
{"target": "es2024", "module": "esnext", "moduleResolution": "bundler", "lib": ["es2024"], "strict": true,
 "noEmit": true, "skipLibCheck": true, "resolveJsonModule": true, "allowJs": true, "types": []}
```

7. Create `config/site.json`:

```json
{"name": "MyTake", "public_origin": "", "brand_voice": "", "language": "en",
 "platforms": ["x", "instagram", "facebook", "youtube", "tiktok", "linkedin", "threads"],
 "alpha_only": true, "indexable": false}
```

8. Write the test `test/server/health.test.js` first. It imports `{ exports }` from `cloudflare:workers` and calls `exports.default.fetch("http://localhost/api/health")`. Run `npm test`. Expected: it fails.
9. Create `src/index.ts` with `export default { async fetch(request: Request, env: Env): Promise<Response> } satisfies ExportedHandler<Env>`. `GET /api/health` returns `Response.json({ ok: true, app: "mytake" })`. Everything else returns 404 `{"error":"not_found"}`. Run `npm test`. Expected: it passes.
10. Create `public/index.html` (title and heading "MyTake", viewport tag, link to `style.css`, no inline script or style) and `public/style.css` (readable at 320 pixels wide, system fonts).
11. Create the two fictional fixture articles. `article.html` has `og:title` "Library may open until 9 pm &amp; on Sundays", `og:site_name` "Example News", `og:description` of two sentences and `og:image` `/thumb.png`. `plain.html` has only a `<title>`.
12. Create `scripts/fixtures-server.mjs` with `node:http` and `node:fs`. It serves only the files in `test/fixtures/` on `127.0.0.1:8788`, plus `/thumb.png` as a tiny PNG built in the script. Unknown names give 404. It never follows `..`.
13. Create `THIRD-PARTY.md` with one row per installed package: name, version, license from its `package.json`, where used.
14. Run `npm test` and `npm run check`. Then start the server in the background, ask for health and stop it:

```sh
mkdir -p out
WRANGLER_SEND_METRICS=false CLOUDFLARE_CF_FETCH_ENABLED=false WRANGLER_HIDE_BANNER=true node_modules/.bin/wrangler dev --port 8787 --ip 127.0.0.1 > out/dev.log 2>&1 &
echo $! > out/dev.pid
sleep 10
curl -s http://127.0.0.1:8787/api/health
kill "$(cat out/dev.pid)"
rm out/dev.pid
```

Expected from `curl`: `{"ok":true,"app":"mytake"}`. Do not put `npm run dev` in the background: stopping `npm` leaves the server running and port 8787 busy.

### Stop if

- Node is not 24 or 26.
- A package version is missing from the registry, or the install fails twice.
- A command asks to sign in to Cloudflare. Local work needs no account.

## Writes

- The code under [Code goes here](#code-goes-here).
- `D/04_execute/receipts/step-00.md` in the [receipt format](reference.md#receipt-format). Add: output of `node -v`, the installed versions from `npm ls --depth=0` and the `curl` answer.
- `D/STATUS.md`: this step's row and the Now table. Never a line under Decisions.
- Commit message: `MyTake step 00: workspace and health route`

## Code goes here

Change only these files. A file the step needs that is not listed means STOP.

`D/04_execute/mytake/package.json`, `D/04_execute/mytake/package-lock.json`, `D/04_execute/mytake/wrangler.jsonc`, `D/04_execute/mytake/tsconfig.json`, `D/04_execute/mytake/vitest.config.ts`, `D/04_execute/mytake/config/site.json`, `D/04_execute/mytake/src/index.ts`, `D/04_execute/mytake/public/index.html`, `D/04_execute/mytake/public/style.css`, `D/04_execute/mytake/test/server/health.test.js`, `D/04_execute/mytake/test/fixtures/article.html`, `D/04_execute/mytake/test/fixtures/plain.html`, `D/04_execute/mytake/scripts/fixtures-server.mjs`, `D/04_execute/mytake/THIRD-PARTY.md`. The app folder's `D/04_execute/mytake/.gitignore` already exists. Do not change it.

## Done when

- S00-T1: health returns 200 and exactly `{"ok":true,"app":"mytake"}`.
- S00-T2: `GET /api/nothing` returns 404 `not_found` (refusal).
- S00-T3: `POST /api/health` with the header `Origin: http://localhost` returns 404 `not_found` (refusal).
- S00-T4: `npm run check` ends with no type error.

**Allowed case:** `GET /api/health` returns 200 and the ok answer (S00-T1).

**Refusal case:** `GET /api/nothing` returns 404 `not_found` (S00-T2).

**Commands:** in `D/04_execute/mytake/`, `npm test` and `npm run check` pass, and the receipt shows their real output.

**Check by hand on phone or desktop:** Desktop only. Run `npm run dev`, open `http://localhost:8787` and see "MyTake". Open `/api/health` and see the ok answer.

## Your decision

Only Luisfe does these:

- Node 24 or 26 is required. `node -v` must show one of them. If it does not, Luisfe installs Node 24 LTS first.
- Approve the one `npm install` below. It uses the npm package registry.

Then, after the pull request and its independent review, Luisfe answers `approve`, `revise` or `hold`. Merging approves this one step only. It moves no Builder stage. The answer is recorded under Decisions on the [status page](../../STATUS.md).
