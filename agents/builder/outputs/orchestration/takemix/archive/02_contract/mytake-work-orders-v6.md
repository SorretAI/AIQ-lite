---
type: contract-annex
revision: 6
decision: pending
---
# Work orders · v6

**History.** Revision 6, replaced by scope v7 and the [build contract](mytake-contract-long-2026-12-28.md). Do not build from it.

[Contract](mytake-contract-v6.md) · [Matrix](mytake-acceptance-v6.md) · [v5 work orders](work-orders.md)

These are future orders. Nothing is assigned now. `C` is `04_execute/mytake/` in the [dossier](../../CONTEXT.md). All paths and names are proposed.

## Rules

Luisfe approves. Opus is architect. Sonnet 5.6 subagents read and write, and a different subagent checks. Each order has one writer, one patch, one independent checker and one human decision: approve, revise or hold. The earlier model assignments are retired. An optional order may be deferred and listed in the final report.

## Orders

Paths are inside `C`.

| ID | Scope and paths | Tests | Depends on |
|---|---|---|---|
| 04a | Teaching walkthrough: `workspace/` | T01 | Accepted Resolve plan |
| 04b | Capture and drafts: `web/` | T02 to T04 | 04a |
| 04c | Editor, handoff and local history: `web/` | T05, T06, T11a (fixed sample page) | 04b |
| 04c1 | PNG cards: `web/`, `design/`, `art/` | T07 | 04c, 04i |
| 04c2 | Silent reel and captions: `web/` | T08, T22, T31, T19 recheck (draft intact, last good package offered) | 04c1, 04g, 04i |
| 04c3 | Personal page generator: `web/` | T09, T11a recheck (real page generator) | 04c2 |
| 04c4 | Placement with a fake service: `web/`, `tests/` | T10, T11b | 04c3 |
| 04c5 | Click report and held `cta_press`: `web/`, `tests/` | T12, T13, T29 | 04c4 |
| 04d | Own-AI exchange and stale returns: `web/`, `tests/` | T14, T28 | 04c |
| 04e | Install help and offer: `help/en/`, `help/es/`, `web/` | T15, T16 | 04c |
| 04g | Package and gate: `gate/` | T19 (gate only) | 04a |
| 04h | Studio, clock scene, SVG card files and clip preparation: `studio/`, `scenes/`, `design/` | T20 | 04a, 04g |
| 04i | Player, clip decode and Canvas 2D fallback: `player/`, `web/` | T21, T26 | 04g, 04h |
| 04j | 3D clip, optional: `blender/`, `scenes/` | T24 | 04g, 04i |
| 04k | Campaign: `scenes/`, `web/`, `art/` | T23, T25, T27 | 04c1, 04c2, 04c3, 04e |
| 04f | Release and contribution guide: `tests/`, repository guides and licenses | T17, T18, T30 | 04a, 04b, 04c, 04c1, 04c2, 04c3, 04d, 04e, 04g, 04h, 04i, 04k, and 04j if included |
| 04l | Goose review window, optional, last: `tools/review-window/` | T30 recheck | Everything else |

## Suggested order

This reaches a usable phone app early.

| Step | Orders |
|---|---|
| 1 | 04a |
| 2 | 04b, then 04c. This is a usable phone app for words |
| 3 | 04g, then 04h |
| 4 | 04i |
| 5 | 04c1, 04c2, 04c3 |
| 6 | 04d, 04e |
| 7 | 04k, then 04j |
| 8 | 04f, the release |
| 9 | Later and separate: 04c4 and 04c5, with [service gates S1 to S4](work-orders.md#service-work-separate-from-the-public-candidate). No hosting comes with them |
| 10 | 04l |

The first release therefore ships without counted links. Tests T10, T11b, T12, T13 and T29 are then named exclusions until step 9.

Each order adds tests only for its IDs and returns the patch revision, paths, checks, failures and rollback. Proof runs, hardware, hosting and spending each need their own approval.
