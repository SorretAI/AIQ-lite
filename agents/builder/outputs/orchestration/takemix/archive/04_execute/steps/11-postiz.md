# Step 11 · Postiz

*`D` is `agents/builder/outputs/orchestration/takemix`. Commands and short file names on this sheet are relative to the app folder, [`D/04_execute/mytake/`](../../../04_execute/mytake/AGENTS.md). Test IDs keep their earlier `S` prefix.*

**Milestone 2. Do not start until the [status page](../../../STATUS.md) records Luisfe's decision that this code may be public.**

**Goal.** Send approved posts to Postiz as drafts, never publish or schedule them.

**You will be able to:** Pick a connected channel and send text and media to Postiz, where you finish by hand.

## Reads

[the contract](../../02_contract/mytake-contract-2026-12-29.md), [the build reference](reference-2026-12-29.md), this sheet, `src/index.ts`, `src/bindings.d.ts`, `src/access.ts`, `src/limits.ts`, `src/media.ts`, `migrations/0001_sign_in.sql`, `vitest.config.ts`, `public/app.js` and `RUNBOOK.md`.

## Steps

1. The `settings` table already exists from step 01. This step adds no migration.
2. Write tests first. Put a made-up `SETTINGS_KEY` in `vitest.config.ts` under `miniflare.bindings`, so the real one is never used.
3. `src/sealed.ts`: `seal(text, keyBase64)` and `open(sealed, keyBase64)` with AES-GCM and a new 12 byte value each time. Without `SETTINGS_KEY`, saving settings answers 409 `not_set_up`.
4. `PUT /api/postiz/settings` takes `{url, key}`. The address must be `https`, or `http` on `localhost` or `127.0.0.1` when the app itself runs on `localhost`. Store it under `postiz_url` and the sealed key under `postiz_key`. `GET /api/postiz/settings` returns `{url, key_set}`. The key is never returned or logged.
5. `src/postiz.ts`: `listChannels(cfg, fetcher)` calls `GET URL/api/public/v1/integrations`. `uploadMedia(cfg, blob, name, fetcher)` calls `POST /upload` with form field `file`. `createDraft(cfg, post, fetcher)` calls `POST /posts`. All send header `Authorization: KEY` with no "Bearer". Follow no redirect. `GET /api/postiz/channels` returns the list from `listChannels`, or 409 `not_set_up`.
6. The draft body is:

```json
{"type":"draft","date":"2026-12-29T12:00:00.000Z","shortLink":false,"tags":[],
 "posts":[{"integration":{"id":"CHANNEL"},"value":[{"content":"TEXT","image":[]}],"settings":{"__type":"x"}}]}
```

`date` is now plus one day. `image` holds what `/upload` returned. `__type` is the channel's identifier. `type` is a constant `draft`. No code path sends `schedule` or `now`.

7. Count every Postiz call: 30 per hour. Over it answer 429. Postiz errors answer 502 `postiz_failed` with its status number only. Do not retry by itself. Some platforms need more settings fields. If a draft is rejected, show the message and check Postiz's current documentation. Do not guess fields.
8. `POST /api/postiz/drafts` takes `{channel_id, platform, text, media_ids}` using media uploaded with `POST /api/media`.
9. `public/plus/postiz.js`: settings screen, channel list, "Send draft" after the person approves, and a note per platform:

| Platform | Likely catch |
|---|---|
| X | Charges for each post a program makes, and more with a link |
| Instagram, Threads | Media must be at a public address |
| Facebook | Pages only |
| YouTube | Video only |
| TikTok | Posts stay private until TikTok audits your app |
| LinkedIn | Personal profile works |

10. Write in `RUNBOOK.md`: the online copy can reach only a public `https` Postiz. It cannot reach your computer or tailnet. Use the computer copy for a local Postiz.
11. Add a short "Second device" setup guide to `RUNBOOK.md`: the private network, installing Postiz and the channel set-up. Every link that earns money is labeled "We earn from this link" right beside it, and an Amazon link also carries "As an Amazon Associate I earn from qualifying purchases." Add no such link unless Luisfe gives it.

### Stop if

- Anything would publish or schedule.
- Postiz code would be copied into this app. It stays a separate program.

## Writes

- The code under [Code goes here](#code-goes-here).
- `D/04_execute/receipts/step-11.md` in the [receipt format](reference-2026-12-29.md#receipt-format). Add: which platforms accepted a draft, which were not tried, and no address or key.
- `D/STATUS.md`: this step's row and the Now table. Never a line under Decisions.
- Commit message: `MyTake step 11: send drafts to Postiz`

## Code goes here

Change only these files. A file the step needs that is not listed means STOP.

`D/04_execute/mytake/src/sealed.ts`, `D/04_execute/mytake/src/postiz.ts`, `D/04_execute/mytake/src/index.ts`, `D/04_execute/mytake/src/bindings.d.ts`, `D/04_execute/mytake/vitest.config.ts`, `D/04_execute/mytake/public/plus/postiz.js`, `D/04_execute/mytake/public/app.js`, `D/04_execute/mytake/public/strings.js`, `D/04_execute/mytake/public/sw.js`, `D/04_execute/mytake/RUNBOOK.md`, `D/04_execute/mytake/THIRD-PARTY.md`, `D/04_execute/mytake/test/server/sealed.test.js`, `D/04_execute/mytake/test/server/postiz.test.js`.

## Done when

- S11-T1: the fake Postiz receives `type` `draft`, the header without "Bearer" and the channel id.
- S11-T2: a caller with no session gets 403, and `allows("pass", "postiz", site)` is false (refusal).
- S11-T3: `GET` settings never contains the key, and the stored value is not the key (refusal).
- S11-T4: `http://10.0.0.5` and `http://localhost` on an online host are refused (refusal).
- S11-T5: the 31st call in an hour gets 429 (refusal).
- S11-T6: a 401 from Postiz gives 502 and nothing is retried.

**Allowed case:** the fake Postiz receives a draft for the chosen channel (S11-T1).

**Refusal case:** a caller with no session gets 403 (S11-T2).

**Commands:** in `D/04_execute/mytake/`, `npm test` and `npm run check` pass, and the receipt shows their real output.

**Check by hand on phone or desktop:** LUISFE: save address and key, list channels, send one draft per channel, open Postiz and see drafts that are not scheduled. Delete them there.

## Your decision

Only Luisfe does these:

- Either use hosted Postiz (it has a monthly fee, Luisfe's decision) or run it yourself: take the compose files from `https://github.com/gitroomhq/postiz-docker-compose`, pin the image to tag v2.31.0, fill in its secrets, run `docker compose up -d` and open port 4007. Running it needs 2 processors, 2 GB of memory and 20 GB of disk.
- Connect channels inside Postiz. Each platform needs your own developer app when self-hosted.
- Add `SETTINGS_KEY` to `.dev.vars`, and online with `npx wrangler secret put SETTINGS_KEY --config wrangler.online.jsonc`. Make a value with `node -e "console.log(require('node:crypto').randomBytes(32).toString('base64'))"`.

Then, after the pull request and its independent review, Luisfe answers `approve`, `revise` or `hold`. Merging approves this one step only. It moves no Builder stage. The answer is recorded under Decisions on the [status page](../../../STATUS.md).
