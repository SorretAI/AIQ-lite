---
type: tool-spec
tool: mytake
decision: pending
---
# MyTake · Tool spec

The five parts of the spec. The idea is in the [blueprint](../../01_init/mytake-blueprint.md). Exact behavior is in the [contract](../../02_contract/mytake-contract.md).

## 1. Runtime and tools

| Item | Value |
|---|---|
| Parts | (a) A web app and its server on one Cloudflare Worker (a small online program), with D1 (database) and R2 (file storage). (b) The home helper: a command-line program on your computer |
| Language | TypeScript for the Worker; plain HTML, CSS and JavaScript for screens. Helper language TBD |
| Build tools | Node 24 or 26; `wrangler` 4.177.0, `vitest` 5.1.2, `typescript` 7.1.2, `@cloudflare/vitest-plugin` 1.13.2 |
| Writing AI | One interface, swappable: Cloudflare Workers AI text model (default) or copy a prompt; your subscription through the helper from step 08. "My style" (saved tone, look, always and never) goes with every AI request |
| Picture | A Cloudflare image model through one image interface (provider, model, prompt, width, height, seed, variants, reference pictures), or "Copy picture prompt" and bring the result back. fal.ai or others later |
| On your computer | yt-dlp (downloader), a speech-to-text program (TBD), your AI company's own command-line program, ffmpeg (video maker) |
| Domain | AIQueue.net |
| Code while building | [`04_execute/mytake/`](../../04_execute/mytake/AGENTS.md) |
| Code after promotion | `aiq/master/02_workbench/tools/mytake/`, one copy only |

## 2. One responsibility

| Item | Value |
|---|---|
| Objective | Turn a shared article or reel plus your angle into your own page, picture or video that keeps the source link |
| Input | A shared link or text, your angle and style, your edits and yes answers, an optional own picture |
| Process | Read the page or fetch the reel; get the gist or concept; draft with an AI; make a new picture or video; publish a page on your yes |
| Output | A landing page, a caption with its link, a new picture, for a reel a new vertical video you can edit and remake (no original footage), anonymous counts on a screen only you see |
| Who produces the input | You, and the linked website |
| Who uses the output | You, and whoever opens the page |
| Scope | Milestone 1: article to live page. Milestone 2: reel to new video and page |
| Exclusions | Posting by itself, getting past blocks, reader profiles, a social feed, shared logins, payment and other users (milestone 3) |

## 3. Type and deployment

| Item | Value |
|---|---|
| Type | Installed web app with a share target (it appears in the phone's share list), plus a command-line helper |
| Phones | Android first. iPhone later by a Shortcut |
| Where it runs | The Worker on your Cloudflare account. The helper on your computer |
| How they talk | The helper asks the Worker for jobs (outbound polling). Your computer opens no port to the internet. The Worker never downloads videos |
| Who is served first | You only, signed in. Published pages are public |
| AXI (rules for commands that agents run) | The project's own commands, helper included, follow the [command rules](../../04_execute/steps/reference.md#script-commands). The web app and outside programs are not covered |
| Command exit codes | 0 success, 1 failure, 2 wrong usage |
| Failure behavior | Your typed words are kept. A blocked page asks you to paste. A failed job says why and can be retried |
| Builder and Guild | Builder builds it here. The [Guild](../../../../../../../aiq/master/03_guild/CONTEXT.md) may use it once it works |

## 4. References

- [Contract](../../02_contract/mytake-contract.md): inputs, outputs, guardrails and what counts as done.
- [Plan](../../03_resolve/mytake-plan.md): step order, what you see, what is reused.
- [Build reference](../../04_execute/steps/reference.md): rules, routes and tables of the code built so far.
- [Step sheets](../../04_execute/steps/CONTEXT.md): one small slice each.
- [Decisions](../../decisions.md): every choice, with its date.
- [Previous spec](mytake-tool-spec-2026-12-29.md), replaced.
- [Third-party list](../../04_execute/mytake/THIRD-PARTY.md) and [license guide](../../../../../../../LICENSE-GUIDE.md): the app is AGPL version 3 only; original art is CC BY-SA 4.0.

Built so far: the project skeleton with a health check (step 00) and your sign-in (step 01). Step 01 has small known faults in the [bug list](../../07_debug/bugs.md), fixed first in step 02.

## 5. Open questions

| Question | Needed by |
|---|---|
| Do you approve the blueprint, this spec, the contract and the plan? | Before step 02 |
| Do you approve step 01? | Before step 02 |
| May the app go on a free `workers.dev` address for the phone test? | Step 02 |
| Is "My style" what you meant by "my process"? | Step 04 |
| Which page should the promo button open? | Step 06 |
| Which AI subscription first, and do its terms allow this use? | Step 08 |
| May the code of milestones 2 and 3 be public? | Before step 08 |
| How long are downloaded originals kept? | Before step 09 |
