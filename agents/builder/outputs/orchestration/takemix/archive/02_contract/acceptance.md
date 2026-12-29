---
type: verification-matrix
revision: 5
---
# Acceptance matrix

**History.** Revision 5, replaced by scope v7 and the [build contract](mytake-contract-long-2026-12-28.md). Do not build from it.

[Contract](takemix-contract.md) · [Assignments](work-orders.md) · [Test stage](../../05_test/CONTEXT.md)

All cases are **unrun**. Use the [library fixture](../01_init/walkthrough.md), temporary storage and fake transports unless a row specifies a separately approved device or test host. Record revision, versions, inputs, procedure, expected and observed result, evidence and reviewer. A blocked case stays visible.

| ID | Procedure | Required observation |
|---|---|---|
| T01 | Read the three teaching folders cold. Change the approved text and decline a suggestion | Original and chosen take are recoverable. The prior approval cannot travel to the new version |
| T02 | Paste no URL, two URLs and a repeated URL. Receive title-only and text-only shares. Repeat cold and warm from a browser and feed app on each supported Android version. Try a second share mid-edit | Explicit choice for ambiguity. No automatic clipboard or network. Current draft survives |
| T03 | Exercise limits at maximum and one over for URL, take, CTA and envelope. Try local host, embedded credentials, tags, private IP literals and an extra field | Accept valid boundaries. Refuse unsafe inputs before effects. Text never executes |
| T04 | Save, reload offline, deny quota, interrupt an update and delete one of two drafts. Simulate an absent worker with a unique marker | Committed draft survives failed writes. Deletion is isolated. No marker in network, logs or caches. Withhold registration if unproven |
| T05 | Assemble both sample messages and compare UTF-8 bytes with a synthetic receiver. Test no hook or CTA and a duplicate source | Exact spacing, accents and one source. Reject duplicated links. No marketing text |
| T06 | Change wording, ordered media, theme, audience, link or measurement separately after approval. Cancel a share and deny clipboard access | Each material change blocks the former payload. Cancel keeps the draft and manual selection remains available |
| T07 | Render both palettes and all three frames at full size and phone scale. Try long copy, accented glyphs, malformed photo and unlicensed artwork | Dimensions, order, alt text and source legible. Overflow fails visibly. Use original art or stop |
| T08 | Play and probe an exported reel, check first/middle/last frames, muted captions and duration. Test caption overflow, unsupported codec and interrupted render | One playable vertical export on an approved Android phone. Incomplete work remains an editable plan with no success claim |
| T09 | Generate a page twice with unchanged inputs. Open offline without scripts. Change the CTA, try hostile markup and a missing file | Same reviewed content. New revision on edit. No external calls, broken assets or private fields |
| T10 | Simulate creating, replaying, timing out and reconciling one link. Retry changed contents with the same key. Attempt access as another owner. Withdraw twice | One URL per request. Reject conflicts and unauthorized management. Safe repeated withdrawal, gone route and no further counts |
| T11 | Record copy, canceled chooser, handoff, human confirmation and an actual reference separately. Change channel and remix a shared page | Distinct evidence states, fresh link per placement, only source and language prefilled on reader remix |
| T12 | For two links, request A twice, click source once, replay the same event and send HEAD and a test preview. Do nothing to B | A has 2 eligible opens and 1 activation. B has 0 and 0 with complete coverage. No platform click inferred |
| T13 | Disable counting, simulate loss of coverage, repeat a refresh, expire the window and enter a platform count | Unknown differs from zero. No double-add. No reader data. Source remains usable through failure |
| T14 | Rehearse both computer guides with synthetic replies. Cancel, reject, paste an oversized reply, edit before return and simulate unavailable AI | Only approved fields copied. No credentials, provider calls, silent replacement or paid fallback. Acceptance starts fresh review. Free editing survives |
| T15 | In EN and ES use public text alone, then video and screenshots. Start without signup. Try a shortcut, missing Share, offline return, iPhone feedback and a canceled chooser | One phone suffices. Guided recovery returns to the same step. All self-service materials remain public. No waitlist interruption before value |
| T16 | Rehearse every [offer branch](access-and-offer.md) in both languages with a fake clock, orders and receipts. Use the cases below | No live effects. A trial with no extras costs $1 for seven days. Only the accepted order can be confirmed. All creative formats survive expiry |
| T17 | Run [accessibility checks](../../../../_shared/05_test/browser-checks.md) on every screen, dialog, error and static page in EN/ES | Report violations, manual decisions and fixes. Keyboard, zoom, screen reader and muted playback pass |
| T18 | From a clean public export follow setup and a sample PR. Inspect package contents, cache policy and requests | No private paths, production data, secrets, operator tools or unlicensed assets. All tests identify actual versions and unsupported claims |

## Cross-checks for the release decision

**T05–T09 · One take.** Without an account or computer, preview all five formats from the same library draft and compare the approved wording and source. Switch templates and check the draft survives. A local page makes no network calls. No scene editor is required.

**T10–T13 · Basic activity.** Verify that a fresh share has counting off. Compare disabled, complete zero, partial and withdrawn windows. Confirm the owner can withdraw one link without disturbing the other. Check logs, requests and exports for reader identifiers and links between membership and post records. A reload never proves a new reader.

**T16 · Offer cases.** Use only isolated fixtures. Record the last screen, selected items, total, membership state and simulated effects for each case.

| Action | Required outcome |
|---|---|
| Skip the waitlist or dismiss the feedback hint | No contact captured. No sale prompt or entitlement. All formats, guides and basic history stay available |
| Join directly or claim after a clone or fork. Repeat the action | No required contact at entry. A single receipt and a base offer. No upsell from joining, no automatic marketing or analytics activation |
| View terms and decline, then choose the $1 trial | Declining starts nothing. Acceptance shows the first optional upsell immediately. No charge yet |
| Skip all extras, then repeat with one explicit selection | $1 alone on the first order. On the second, add only the selected price to the displayed total. No preselection |
| Missing terms, unverified follow-up contact, failed or uncertain payment | No activation. Block incomplete checkout. Reconcile uncertainty before retrying |
| Interrupt, resume, repeat confirmation and simulate day eight | One confirmed base payment, one service window, no duplicate charge or extension. No automatic renewal, hosted inference or advanced analytics |
| Simulate 14, 15, 25 and 26 eligible group requests | Waiting, eligible for scheduling, full, next group. Payment alone never confirms a seat |

At 03 select a reproducible test entry point and pin it in the plan. Proposed local commands from the candidate root are `node --test tests/*.test.mjs` for fixture checks and `node tests/browser.mjs --fixture library --offline` for isolated browser checks. They are future interfaces. For a selected video use `ffprobe -v error -show_streams -show_format -of json <reviewed-file>` and compare with the media contract. Probe output alone cannot establish readability or sync.

At 05 the independent reviewer reproduces each included case and supplies a minimal failing example for any discrepancy. At 06 report phone and host evidence separately. A skipped or mocked operation stays unverified. For failed cases return to the named slice, preserve the original failure and replay dependent cases.
