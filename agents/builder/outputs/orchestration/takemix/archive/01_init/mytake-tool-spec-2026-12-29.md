---
type: tool-spec
tool: mytake
decision: pending
---
# MyTake · Tool spec

The five parts of the spec. The idea is in the [blueprint](mytake-blueprint-2026-12-29.md). Exact behavior is in the [contract](../02_contract/mytake-contract-2026-12-29.md).

## 1. Runtime and tools

| Item | Value |
|---|---|
| Language | TypeScript for the server; plain HTML, CSS and JavaScript for the screens. No screen framework, no build step for pages |
| Runtime | Node 24 or 26 on Linux or macOS for building and running; one Cloudflare Worker (a small server program) |
| Entry point | `src/index.ts` for the server, `public/index.html` for the app |
| Storage | D1 (database) and R2 (file storage), local first. Drafts in the phone's browser storage |
| Build tools | `wrangler` 4.177.0, `vitest` 5.1.2, `typescript` 7.1.2, `@cloudflare/vitest-plugin` 1.13.2 |
| Runtime package | Mediabunny 1.66.8, for video in the browser. Added in step 07 |
| Outside programs | Tailscale (step 04); Blender, ffmpeg and a Lobster trial (step 06) |
| Outside service | Cloudflare's public DNS service, asked from step 02 for the address of the linked website |
| Allowed operations | Fetch a public web page the person asks for; store drafts, pages and media; open the share menu on a tap |
| Forbidden operations | Posting by itself, calling an AI service, tracking readers, altering a publisher's photo, spending, deploying |
| Code while building | [`04_execute/mytake/`](../../04_execute/mytake/AGENTS.md) |
| Code after promotion | `aiq/master/02_workbench/tools/mytake/`, one copy only |

## 2. One responsibility

| Item | Value |
|---|---|
| Objective | Turn one article link and a person's own take into something they can share, with a page that keeps the original link |
| Input | A link or shared text, the person's words, an optional own picture, their confirmations |
| Process | Read the page's title and preview picture safely; save the draft on the phone; draw pictures and video; on a yes, publish a page |
| Output | A message, pictures, a silent video, a web page and a delete key |
| Who produces the input | The person, and the linked website for title and preview picture |
| Who uses the output | The person who shares it, and whoever opens the page |
| Scope | Milestone 1: the app on the owner's phone, steps 00 to 09 |
| Exclusions | Online hosting, Postiz, customer copies and payment (milestones 2 and 3); accounts, sync, sound, feeds, comments |

## 3. Type and deployment

| Item | Value |
|---|---|
| Type | Web app that installs on an Android phone, with a few setup commands |
| Where it runs | Your computer. The phone reaches it over Tailscale, a private network between your devices |
| Later | Online for you (step 10), with drafts to Postiz (step 11). Customer copies are configuration, not a second code base |
| Who is served first | The owner only. While the alpha lasts, fetching links and publishing need the owner's sign-in |
| AXI (rules for commands that agents run) | Partial. The project's own commands follow them: help, version, clear exit codes, no prompts for agents, no overwrite without `--force`. The web app and outside tools are not covered |
| Command exit codes | 0 success, 1 failure, 2 wrong usage |
| Failure behavior | A refusal stores nothing new and keeps what you typed. Missing video support falls back to a still |
| Builder and Guild | Builder builds it here. The [Guild](../../../../../../../aiq/master/03_guild/CONTEXT.md) may use it once it works |

## 4. References

- [Contract](../02_contract/mytake-contract-2026-12-29.md): inputs, outputs, guardrails and what counts as done.
- [Build reference](../04_execute/steps/reference-2026-12-29.md): routes, data tables, limits, command rules and the receipt.
- [Plan](../03_resolve/mytake-plan-2026-12-29.md): step order, folders, tests, risks and rollback.
- [Step sheets](../../04_execute/steps/CONTEXT.md): one small slice each.
- [Decisions](../../decisions.md): every choice made, with its date.
- [Approved scope](mytake-scope-v7.md): the source of this spec, kept with its approval.
- [Third-party list](../../04_execute/mytake/THIRD-PARTY.md) and [license guide](../../../../../../../LICENSE-GUIDE.md): the app is AGPL version 3 only; original art is CC BY-SA 4.0.

What has been built so far: the project skeleton with a health check (step 00) and the owner's sign-in (step 01). Both were written before this contract was approved. Step 01 has small known faults, listed in the [bug list](../../07_debug/bugs.md) and fixed first in step 02.

## 5. Open questions

| Question | Needed by |
|---|---|
| Do you approve the blueprint, this spec, the contract and the plan? | Before step 02 |
| Do you approve step 01? | Before step 02 |
| Public code includes some screens for paid levels from step 06 on. Published code cannot be taken back. Is that all right? | Before step 06 |
| May the code for milestones 2 and 3 be public? If it is, what does private code access mean for the membership with setup help? | Before milestone 2 |
| Should the build use extra media tools kept outside this repository? The contract does not. | Not set |
