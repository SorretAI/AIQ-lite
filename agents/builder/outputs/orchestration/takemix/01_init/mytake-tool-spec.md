---
type: tool-spec
tool: mytake
decision: pending
---
# MyTake · Tool spec

The five parts of the spec. The idea is in the [blueprint](mytake-blueprint.md). Exact behavior is in the [contract](../02_contract/mytake-contract.md).

## 1. Runtime and tools

| Item | Value |
|---|---|
| Parts | (a) A web app and its server on one Cloudflare Worker (a small online program), with D1 (database) and R2 (file storage). (b) The home helper: a command-line program on your computer that runs your own tools |
| Language | TypeScript for the Worker; plain HTML, CSS and JavaScript for screens; JavaScript on Node for the helper, with no added package |
| Build tools | Node 24 or 26; `wrangler` 4.177.0, `vitest` 5.1.2, `typescript` 7.1.2, `@cloudflare/vitest-plugin` 1.13.2 |
| Search | Your search tool with its own search server, and your keyword tool for English stories. The writing AI proposes the search words |
| Writing AI | One interface, swappable: a Cloudflare text model (default), copy a prompt, or your subscription through the helper (step 05). "My style" goes with every request |
| Picture | One image interface. Your image tool with Cloudflare's models first; Hugging Face, MuAPI or fal.ai later, chosen for cost; or copy the prompt and bring the result back |
| Video | yt-dlp (downloader), speech to text (TBD), your reel tool for reusable footage, drawing programs in Lobster and C++, ffmpeg (video maker). Later picture-to-video by a service, then ComfyUI on a rented GPU |
| Browser | Your program-run browser, for pages that need a real browser (step 04) and to check published pages (step 07). Never to get past a block |
| Domain | AIQueue.net |
| Code while building | [`04_execute/mytake/`](../04_execute/mytake/AGENTS.md) |
| Code after promotion | `aiq/master/02_workbench/tools/mytake/`, one copy only |

## 2. One responsibility

| Item | Value |
|---|---|
| Objective | Turn a shared article or reel plus your angle into your own page, picture or video that keeps the source link |
| Input | A shared link or text, your angle and style, your edits and yes answers, an optional own picture |
| Process | Read the page or fetch the reel; get the gist or concept; search for other reports, angles and media; show the evidence; draft with an AI; make a new picture or video; publish a page on your yes |
| Output | Evidence with links, angle ideas, a landing page, a caption with its link, a new picture, for a reel a new vertical video you can edit and remake, anonymous counts on a screen only you see |
| Who produces the input | You, the linked website and the search results |
| Who uses the output | You, and whoever opens the page |
| Scope | Milestone 1: article to live page. Milestone 2: reel to new video and page. Milestone 3 in outline |
| Exclusions | Posting by itself, verdicts of true or fake, realistic AI media of real people (architect's limit), getting past blocks, reader profiles, a social feed, shared logins, payment and other users (milestone 3) |

## 3. Type and deployment

| Item | Value |
|---|---|
| Type | Installed web app with a share target (it appears in the phone's share list), plus a command-line helper |
| Phones | Android first. iPhone later by a Shortcut |
| Where it runs | The Worker on your Cloudflare account. The helper on your computer first; a rented server later |
| How they talk | The helper asks the Worker for jobs (outbound polling). Your computer opens no port to the internet. The Worker never downloads videos |
| Private tools | They stay outside this repository. The app knows only the [tool requests](../02_contract/mytake-contract.md#tool-requests). Their commands sit in a settings file on your computer |
| Who is served first | You only, signed in. Published pages are public |
| Money | Free allowance only. Paid services off, daily limit 0, until you choose |
| AXI (rules for commands that agents run) | The project's own commands, helper included, follow the [command rules](../04_execute/steps/reference.md#script-commands). The web app and outside programs are not covered |
| Command exit codes | 0 success, 1 failure, 2 wrong usage |
| Failure behavior | Your typed words are kept. A blocked page asks you to paste. A failed job says why and can be retried. With the computer off you can still write and publish |
| Builder and Guild | Builder builds it here. The [Guild](../../../../../../aiq/master/03_guild/CONTEXT.md) may use it once it works |

## 4. References

- [Contract](../02_contract/mytake-contract.md): inputs, outputs, guardrails and what counts as done.
- [Plan](../03_resolve/mytake-plan.md): step order, what you see, what is reused.
- [Build reference](../04_execute/steps/reference.md): rules, routes and tables of the code built so far.
- [Step sheets](../04_execute/steps/CONTEXT.md): one small slice each.
- [Decisions](../decisions.md): every choice, with its date.
- [Previous spec](../archive/01_init/mytake-tool-spec-2026-12-29-remix.md), replaced.
- [Third-party list](../04_execute/mytake/THIRD-PARTY.md) and [license guide](../../../../../../LICENSE-GUIDE.md): the app is AGPL version 3 only; original art is CC BY-SA 4.0.

Built so far: the project skeleton with a health check (step 00) and your sign-in (step 01). Step 01 has small known faults in the [bug list](../07_debug/bugs.md), fixed first in step 02.

## 5. Open questions

| Question | Needed by |
|---|---|
| Do you approve the blueprint, this spec, the contract and the plan? | Before step 02 |
| Do you approve step 01? | Before step 02 |
| Which AI subscription first, and do its terms allow this use? | Step 05 |
| May the code for reels and paid features be public? | Before step 09 |
| Which speech-to-text program? | Step 09 |
| Which paid service first, with what daily limit? | Before step 12 |
