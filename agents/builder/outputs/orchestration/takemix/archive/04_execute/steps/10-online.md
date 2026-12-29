# Step 10 · Online for Luisfe only

*`D` is `agents/builder/outputs/orchestration/takemix`. Commands and short file names on this sheet are relative to the app folder, [`D/04_execute/mytake/`](../../../04_execute/mytake/AGENTS.md). Test IDs keep their earlier `S` prefix.*

**Milestone 2. Do not start until the [status page](../../../STATUS.md) records Luisfe's decision that this code may be public.**

**Goal.** Put the same code on Cloudflare, usable from anywhere, with only the owner able to publish.

**You will be able to:** Open your own address on the phone without your computer, publish a page and take it down.

## Reads

[the contract](../../02_contract/mytake-contract-2026-12-29.md), [the build reference](reference-2026-12-29.md), this sheet, `wrangler.jsonc`, `config/site.json`, `migrations/`, `scripts/owner-key.mjs`, its test and `scripts/lib/axi.mjs`.

## Steps

1. LUISFE: `npx wrangler login`, then `npx wrangler d1 create mytake` and `npx wrangler r2 bucket create mytake-media`. Give OpenCode only the database id that is printed.
2. Create `wrangler.online.jsonc` as a full copy of `wrangler.jsonc` with `database_id` added. The owner's domain is AIQueue.net: add `"routes": [{"pattern": "aiqueue.net", "custom_domain": true}]` and `"workers_dev": false`. The domain must already be active on Cloudflare. If it is not, STOP, or use the free `workers.dev` address only if Luisfe says so. Keep routes out of `wrangler.jsonc`, because they change the host that local runs see.
3. `config/site.json`: set `public_origin` to `https://aiqueue.net`, or to the other `https` address Luisfe gives. Pictures and reels show this address (step 08). Keep `alpha_only` true and `indexable` false. No `FIXTURE_ORIGIN` ever goes online.
4. `scripts/owner-key.mjs`: add `--remote`, which uses `--remote --config wrangler.online.jsonc`. Test `buildCommand(flag)` without running it. Any other flag is refused, and so are both flags together (exit 2).
5. `scripts/smoke.mjs`: `runSmoke(baseUrl, fetcher)` checks health 200, `/p/zzzzzzzzzz` 404, a wrong key 401 (with `Origin`), and `POST /api/sources` with no session, sending the address `http://192.168.1.5/` (with `Origin`). It reads `alpha_only` from `GET /api/config`: when true it expects 403, else 400 `address_refused`. It takes the address as its one argument (no argument shows the home view), gives each request 10 seconds, prints a TOON table `checks[4]{check,expected,got,result}` and exits 1 if any line fails. It uses `runCli` with a 60 second limit. Test with a fake fetcher.
6. `RUNBOOK.md` lists the commands below in order, with what each prints. `CFG` means `--config wrangler.online.jsonc`. It has a part "After merging a stage that adds a migration": make a backup (step 10 export), run the remote migration (step 7), deploy (step 8), run the smoke test (step 9). Luisfe runs all four.
7. LUISFE: `npx wrangler d1 migrations apply mytake --remote CFG`. Expected: every migration applied.
8. LUISFE: `npx wrangler deploy CFG`. Expected: the address.
9. LUISFE: `npm run owner-key -- --remote`, then `node scripts/smoke.mjs https://YOUR-ADDRESS`. Expected: all pass. A later `npx wrangler secret put NAME CFG` is how a secret goes online. Luisfe types the value at the prompt.
10. LUISFE, backup drill: `npx wrangler d1 export mytake --remote --output=out/backup.sql CFG`. Then load it into a scratch copy: `npx wrangler d1 execute mytake --local --persist-to out/drill --file=out/backup.sql`. Expected: no error. Media files are not in this backup. Write that in `RUNBOOK.md`.
11. LUISFE, restore drill (test data only): publish a test page, note the time, take it down, then `npx wrangler d1 time-travel restore mytake --timestamp=TIME CFG`. Expected: the page is live again. Take it down again.
12. LUISFE, rollback drill: `npx wrangler deployments list CFG`, then `npx wrangler rollback CFG`, run the smoke test, then deploy again.
13. LUISFE: in the Cloudflare dashboard confirm the plan is free and no usage alert or charge shows. Free limits: 100,000 requests a day, 10 ms of processor time each, D1 5 GB, R2 10 GB.
14. Turn on the caller address, off since step 02: `wrangler.online.jsonc` sets the variable `TRUST_CF_IP` to `"true"`, and `callerKey` reads the `CF-Connecting-IP` header only then. Test both cases; S02-T13 stays as it is. Do this before the deploy of step 8.
15. LUISFE, caller address check: the header is trusted only if Cloudflare sets it itself. This is unverified until this step. Send six wrong keys to the online address, each request with a different made-up `CF-Connecting-IP` header and the right `Origin`. Expected: the sixth answers 429. If it answers 401, STOP and record a bug.

### Stop if

- Any step would cost money or ask for a paid plan.
- A request fails for going over the processor limit. Report it.
- A smoke line fails. Roll back.

## Writes

- The code under [Code goes here](#code-goes-here).
- `D/04_execute/receipts/step-10.md` in the [receipt format](reference-2026-12-29.md#receipt-format). Add: smoke output, drill results, and "spending: zero" only if Luisfe confirmed it. No account ids or keys.
- `D/STATUS.md`: this step's row and the Now table. Never a line under Decisions.
- Commit message: `MyTake step 10: owner-only online setup and runbook`

## Code goes here

Change only these files. A file the step needs that is not listed means STOP.

`D/04_execute/mytake/wrangler.online.jsonc`, `D/04_execute/mytake/config/site.json`, `D/04_execute/mytake/scripts/owner-key.mjs`, `D/04_execute/mytake/scripts/owner-key.test.mjs`, `D/04_execute/mytake/scripts/smoke.mjs`, `D/04_execute/mytake/scripts/smoke.test.mjs`, `D/04_execute/mytake/RUNBOOK.md`, `D/04_execute/mytake/src/limits.ts`, `D/04_execute/mytake/src/auth.ts`, `D/04_execute/mytake/src/bindings.d.ts`, `D/04_execute/mytake/test/server/auth.test.js`.

## Done when

- S10-T1: `runSmoke` passes with a fake server that answers as above.
- S10-T2: it fails when capture without a session answers 201 (refusal).
- S10-T3: `buildCommand("--prod")` is refused (refusal).
- S10-T4: `wrangler.online.jsonc` holds no secret, and `wrangler.jsonc` has no `routes` (refusal).
- S10-T5: `npm test` and `npm run check` pass before any deploy.
- S10-T6: `node scripts/smoke.mjs` with `--help` or nothing exits 0 and makes no request. `--bogus` or a value that is not an address exits 2 (refusal).

**Allowed case:** the smoke test passes against a fake server (S10-T1).

**Refusal case:** the smoke test fails when capture with no session is accepted (S10-T2).

**Commands:** in `D/04_execute/mytake/`, `npm test` and `npm run check` pass, and the receipt shows their real output.

**Check by hand on phone or desktop:** On mobile data, with the computer off: sign in, publish, open the page in a private tab, take it down. Signed out, publishing is refused.

## Your decision

Only Luisfe does these:

All of these are LUISFE steps: a Cloudflare account, `npx wrangler login`, creating the database and bucket, typing secrets, the domain, deploying and the drills. Cloudflare may ask for a payment card to turn on R2 (file storage), even on the free plan. Check first. Adding a card is Luisfe's decision. Spending stays zero, else STOP.

Then, after the pull request and its independent review, Luisfe answers `approve`, `revise` or `hold`. Merging approves this one step only. It moves no Builder stage. The answer is recorded under Decisions on the [status page](../../../STATUS.md).
