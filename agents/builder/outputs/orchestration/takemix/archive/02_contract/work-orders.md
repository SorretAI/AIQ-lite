---
type: contract-annex
revision: 5
---
# What gets built, in what order

**History.** Revision 5, replaced by scope v7 and the [build contract](mytake-contract-long-2026-12-28.md). Do not build from it.

[Review queue](../01_init/01_pipeline/README.md) · [Contract](takemix-contract.md) · [Test IDs](acceptance.md)

These are future work orders. `D` is [the MyTake dossier](../../CONTEXT.md). `C` is `D/04_execute/mytake/`. Paths below are relative to `C` unless prefixed with `D/`. Every script name in the first table is proposed. Resolve may propose smaller file groupings while keeping review boundaries. No script is delivered with this contract.

## Assignment rules

After the human accepts 02 and assigns a card, the architect coordinates the new thread. Request **gpt-6.2-sol** for the 03 plan and each authorized 04 implementation. Request **gpt-6-luna** for bounded reading and documentation tasks, with a separate assignment for each write. The architect owns synthesis and technical decisions. Verify the available route before dispatch. One writer per assignment. Give the reviewer read-only access to the same reviewed inputs and returned evidence. For each row open one [review record](../../../../../../../_templates/review.md), check the named test IDs and one adverse case, and return the smallest reproducible failure. Stop for **approve**, **revise** or **hold** before moving on. An optional route may be explicitly deferred. List the gap in the final report.

## From decision to evidence

| Stage | Input and owner | Return before proceeding |
|---|---|---|
| 01 Init · 00 then 01 | Architect compares [decisions](../01_init/takemix-tool-spec.md#5-decisions-for-master), [blueprint](../01_init/takemix-blueprint.md) and [paper trace](../01_init/walkthrough.md) | Separate dated scope and trace decisions. Stop before contract acceptance |
| 02 Contract | Architect checks the accepted trace against [the contract](takemix-contract.md) and annexes | Decision per component, withheld actions and unresolved terms. No automatic dispatch |
| 03 Resolve | Assigned lead maps accepted requirements and tests to paths | `D/03_resolve/mytake-plan.md` with versions, costs, fallback and rollback. Plan only |
| 04 Execute | Assigned lead takes one approved row below | Candidate change plus `D/04_execute/<card>-review.md`. Human review after every row |
| 05 Test | Independent reviewer replays the accepted candidate and T01–T18 | `D/05_test/mytake-test-report.md` with observed results, failures and blocked checks |
| 06 Run | Maintainer and observer use one approved device or service target | `D/06_run/mytake-live-report.md` with actual versions, evidence, cleanup and gaps. No combined permissions |
| 07 Debug and return | Architect routes each failure to its originating assignment and verifies replay | `D/07_debug/mytake-final.md` and `D/07_debug/return-to-master-mytake.md` with exact candidate, rollback and release recommendation. Master waits for publication authority |

## 04 · One patch per human decision

| Order | Read and transform | Candidate paths and output | What the reviewer shows the human |
|---|---|---|---|
| 04a · Teach | [Paper trace](../01_init/walkthrough.md) → a fictional file walkthrough | `workspace/CONTEXT.md` plus `01_cloud/output/library/`, `02_workbench/output/library/` and `03_guild/output/library/` with the [Master records](../../../../../../../aiq/master/CONTEXT.md) | T01 · Trace an edit and a rejected suggestion without opening the app |
| 04b · Capture | Select one link and original words → save a local draft | `web/index.html`, `style.css`, `app.js`, `manifest.webmanifest`, `sw.js`, `intake.js` and `drafts.js` under `web/` | T02–T04 · Reopen offline, decline a second share, prove an inactive worker cannot leak a marker |
| 04c · Editor and handoff | Saved submission → local angles → final text and explicit confirmation | `web/editor.js`, `web/share.js`, localized labels and preview. A text-only handoff works now | T05–T06 · Compare received bytes, mutate one word, cancel the chooser |
| 04c1 · Cards | Approved words and rights → one illustration or three ordered frames | `web/art.js`, locally drawn SVG templates, PNG export, alt text and media manifest per [media contract](media.md) | T07 · Inspect two palettes and a rejected overflow case |
| 04c2 · Reel | Approved copy, illustration and template → storyboard, timed captions, vertical output | `web/reel.js`, capability check, reviewed local encoder route, verified file and transcript | T08 · Play the muted result and reject unreadable captions. Show fallback on a second target |
| 04c3 · Generator | Selected public fields → standalone story page | `web/page.js`, `web/templates/story.html` and `story.css` in the same templates folder. Produce the [local export](page-and-placement.md) | T09 · Open offline with scripts disabled and compare against the preview |
| 04c4 · Placement | Page decision + audience → link, exact payload, send history | `web/placements.js`, `web/publisher.js` and `tests/fakes/publisher.mjs`. Simulate publication and withdrawal | T10–T11 · Switch audience and verify fresh approval. Reconcile an interrupted upload |
| 04c5 · Click report | Opaque placement and event fixtures → bounded aggregate views | `web/counts.js` and `tests/fakes/counts.mjs`. Exercise counted and uncounted pages | T12–T13 · Contrast two links, duplicate delivery, unknown and zero |
| 04d · Bring your own AI | Selected text → reviewed manual transfer to the member’s computer → compare a pasted reply | `workspace/ai-help/CONTEXT.md`, bilingual instructions, `web/suggest.js` and `tests/fixtures/edits/`. No provider adapter | T14 · Verify both harness guides with fictional replies, then show unavailable access, cancellation and a stale return |
| 04e · Install and offer | Public EN/ES guide → guided recovery → optional waitlist after value → [member offer](access-and-offer.md) | `help/en/`, `help/es/`, `web/templates/welcome.html` and `tests/fakes/members.mjs`. Include captions, screenshots and transcript. Recording needs separate authority | T15–T16 · Recover unaided, skip signup, claim, accept the $1 trial and skip all extras. Show a failed payment and retry |
| 04f · Contribute | Reviewed candidate → public setup, privacy, rights, reports and contribution path | `README.md`, `CONTRIBUTING.md`, `SECURITY.md`, reviewed license and `.github/` issue and PR templates | T17–T18 · Rebuild in isolation and demonstrate one translation edit |

Each assignment may add tests only for its own IDs under `tests/`. Return `D/04_execute/<card>-review.md` with the patch revision, affected paths, checks, observed failures and proposed rollback. A person must accept the exact evidence. Revert a defective slice by restoring its last accepted candidate in isolation, preserving personal work and independent records. Never reset the whole checkout.

## Service work separate from the public candidate

| Gate | Input → implementation work → output | Proof to authorize the next operation |
|---|---|---|
| S1 · Resolve | Approved D8 and [page contract](page-and-placement.md) → select an owner-controlled host, authentication, quotas, asset policy and retention → private deployment plan | Confirm a distinct origin, withdrawal, logging policy, costs and rollback. No hosting action |
| S2 · Implement | Reviewed S1 → private `publisher` and `counters` handlers using the same interface as 04c4–5 → local service candidate and temporary storage | Run T09–T13 against a loopback fixture, including cross-owner refusal and duplicate events |
| S3 · Rehearse | Separate permission for a named test origin → publish one fictional page with two codes → withdraw it | Verify HTML, link isolation, aggregate readout, access boundaries and removal. Return redacted evidence. Stop before public service activation |
| S4 · Connect | Owner accepts S3 and exact public origin → enable only the approved adapter → verify one end-to-end placement | Distinct authorization for the page, count mode and any actual share. Roll back the adapter and withdraw the test page independently |

The real service must pass these gates before claiming live click tracking. The membership and payment service needs an independent contract, sandbox test, terms and separate live authorization. Keep AI assistance inside the member’s own workspace. No hosted AI project is commissioned. An offline fake cannot confer entitlement or count real traffic.

## What the earlier scripts contribute

These are names from the Luisfe Builder Review 18 reference material. The walkthrough and contract above carry the required behavior into the public project. Private files are unnecessary to build it.

| Reference | Preserve as a case | Difference in Lite |
|---|---|---|
| `Android-share/` · `UrlIntake.java`, `InboxActivity.java` and URL tests | Shared title, mixed text, paste and EN/ES | No APK, desktop submission, USB or VPN prerequisite |
| `builder/localweb.py` · intake and join, `builder/common.py` | Input validation, duplicate handling, atomic evidence and fingerprints | Local draft IDs distinguish two opinions on one URL. Contacts optional at join |
| `builder/discovery.py` and `workflow.py` · brief, prompt, import, rating | Separate claims, attribution, rights, original words, prompt and choice | No background retrieval, cloud search, copied account settings or inference required |
| `Story-01/studio/` · `build.py`, `studio.js`, `tests.cjs` | Three angles, language-specific editing, preview and export | Generic personal voice and one chosen channel suffice |
| `builder/studio.py` · card, probe, landscape, vertical | Check text fit, 1080 × 1350, approved clip bounds and 9:16 output | Start with a template and original art. Defer clip editing. A proof montage cannot pass as a finished reel |
| `builder/workflow.py` · queue, approve, export, metrics | Review actual payload, invalidate stale approvals, separate absent data | Hand off manually, record per-placement evidence. Keep `adapters.py` and `postiz.py` outside the free execution path |
| `Story-01/landing/` · `landing.py`, `page.html`, `copy.json` and tests | One bilingual template, source attribution, static preview and aggregate report | Distinct placement codes. Earlier page loads do not measure clicks. Separate the membership page |
| `First-run/`, Android tests, `builder/tests.py` and rehearsal receipts | Diagnosis, duplicate handling, simulated versus observed effects | Recreate only synthetic examples. Keep private interventions, scheduler and calendar separate |
