---
type: verification-matrix
revision: 6
decision: pending
---
# Acceptance matrix · v6

**History.** Revision 6, replaced by scope v7 and the [build contract](mytake-contract-long-2026-12-28.md). Do not build from it.

[Contract](mytake-contract-v6.md) · [Work orders](mytake-work-orders-v6.md) · [v5 matrix](acceptance.md)

All cases are **unrun**. Use fictional fixtures, temporary storage and fake services unless a row says otherwise. Record revision, versions, inputs, procedure, expected and observed result, evidence and reviewer. A blocked case stays visible.

In the Needs column, "approval" means a separate human approval. "Human" means a person judges the result.

## Carried IDs

"v5" means the row in the [v5 matrix](acceptance.md) applies unchanged.

| ID | Procedure | Required observation | Needs |
|---|---|---|---|
| T01 | v5: teaching folders | v5 | human |
| T02 | v5: paste and share intake | v5 | phone, install |
| T03 | v5: input limits and hostile input | v5 | none |
| T04 | v5: save, offline, failed update. Also leave a draft without pressing **Save draft** | v5. **Save draft** is the only save | install |
| T05 | v5: exact message bytes. Also compare two drafts, edit one, go back without a change, then change the thought | v5. Both drafts are editable. Going back without a change keeps the edit. Two fresh drafts appear and the previous manual version can be recovered | none |
| T06 | v5: change after approval | v5 | none |
| T07 | Render both palettes and all three frames on the phone, at full size and phone scale. Try long copy, accents, a malformed photo and unlicensed art | Cards save as PNG, 1080 by 1350, in order, with alt text and legible source. No SVG card file is saved on the phone. Overflow is shown and blocks export. Use original art or stop | phone, human |
| T08 | Play and probe an exported reel. Check first, middle and last frames, captions, duration, caption overflow, missing encoder and interrupted render. Also compare two looks, then start a matching reel | One silent vertical reel of 6 to 30 seconds (12 by default), under 50 MiB, plays on an approved Android phone. The result says whether it is MP4 or WebM. No audio track. Incomplete work stays an editable storyboard with no success claim. **Use this once** and **Remember for this theme** are offered. The remembered choice is offered on the next matching reel and the author decides | phone, human, approval |
| T09 | v5: page generation. Also choose reel first | v5. The take shows first. When chosen, the reel shows first and paused | none |
| T10 | v5: create, replay and withdraw a link (fake service) | v5 | none |
| T11a | The part of v5 T11 that needs no hosting: record a copy, a canceled chooser, a handoff, the person's confirmation, a recorded reference and a changed channel, then remix a shared page | Each is a separate evidence state in the local history. A remix receives only the source and language. Order 04c runs it against a fixed sample page. Order 04c3 rechecks it with the real page generator | none |
| T11b | The rest of v5 T11 (fake service): counted links across placements | A fresh counted link for each placement | none |
| T12 | v5: opens and source clicks | v5 | none |
| T13 | v5: unknown is not zero | v5 | none |
| T14 | v5: own-AI text exchange | v5 | human |
| T15 | v5: bilingual help and recovery | v5 | phone, install, human |
| T16 | Rehearse every offer branch in EN and ES with a fake clock, orders and receipts | The narrowed offer of one problem by message plus one recheck, shown on the review screen before payment. The data boundaries (kept privately) hold. No extras appear and the total stays $1. Decline starts nothing. Failed or uncertain payment activates nothing. No renewal. All formats survive expiry. Group-size cases are held | human |
| T17 | v5: accessibility checks | v5 | phone, human |
| T18 | From a clean public export, follow setup and a sample pull request. Inspect contents, licenses, credits, cache policy and requests | No private paths, data, secrets or operator tools. Each folder carries its stated license, third-party items keep their terms and every asset has a credit entry. The SVG card files exist, contain no script or remote reference and match the credits. Untested claims are named | network, human |

The v5 [cross-checks](acceptance.md#cross-checks-for-the-release-decision) for one take and basic activity still apply. In the basic-activity check, the parts about counts wait for step 9 of the [suggested order](mytake-work-orders-v6.md#suggested-order). Its offer cases give way to T16.

## New IDs

| ID | Procedure | Required observation | Needs |
|---|---|---|---|
| T19 | P4: feed the gate each refused case, natively and in WASM. Also name an output that already exists | Each is refused with file and reason, before effects. Exit codes match the contract and nothing is overwritten. The draft stays intact and the last good package is offered. Order 04g tests the gate. Order 04c2 rechecks the two app parts: the intact draft and the offer of the last good package | approval |
| T20 | P1: build the clock scene twice | No manual step and the same fingerprint | approval |
| T21 | P2: draw frames 0, 180 and 359 natively and in WASM. Draw the same frames with the Canvas 2D fallback | Native and WASM are within the [tolerance](mytake-scene-package-v6.md#proofs). A person compares the fallback frames | approval, human |
| T22 | P3: the real phone run | Accented text fits, offline play and export, playback, targets recorded | phone, install, approval, human |
| T23 | P5: rebuild, then adapt the campaign from public files. Try `brief.json` bounds, check `outputs.json` and add an asset with unclear rights. Play the video on the landing page | Four outputs both times, no old wording or links, no old `copy` text after adaptation, original intact. Out-of-bounds fields are refused. `outputs.json` is complete. Unclear rights hold the affected outputs and a substitute is offered. The player is skippable and the transcript is readable | human, approval |
| T24 | P6: render the 3D clip twice | Same look, accepted by the gate, words drawn over it | approval, human |
| T25 | Review a sample AI plate record and the matching route without AI. No paid call | All record fields and the "AI-generated" label. The route without AI gives the same words and timing | human |
| T26 | Turn on reduced motion, use a clip shorter than the scene, break the clip decode | Replacement motion. With reduced motion, a clip slot shows its poster, a still shows itself and an empty slot shows its fallback shapes. Hold or loop as named. Poster shown with a note | phone |
| T27 | Change the campaign claim after some outputs are sent | Every unsent output reopens. Published records stay | none |
| T28 | Return a good result and a stale result, then disconnect the workstation mid-exchange | Stale result refused. Draft intact and editable. A returned version can be accepted or rejected, and the original is kept | none |
| T29 | **Held.** Count `cta_press` on a campaign page with a fake service | Campaign pages only, same limits as `source_click`. Personal pages send nothing | approval |
| T30 | Inspect every screen, file and request of the candidate | No MoA, MAB, extras, automatic phone link or server AI appears anywhere | human |
| T31 | With a Spanish draft, open a package offline on the phone and export a silent reel | The gate accepts it, the words fill their slots and the exported reel plays with no audio track | phone, install, approval, human |
