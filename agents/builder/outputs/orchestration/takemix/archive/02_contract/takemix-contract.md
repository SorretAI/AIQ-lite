---
type: build-contract
tool: mytake
revision: 5
decision: pending
---
# AIQ-Lite · MyTake build contract · Revision 5

**History.** Revision 5, replaced by scope v7 and the [build contract](mytake-contract-long-2026-12-28.md). Do not build from it.

**For human review.** The [review desk](../../CONTEXT.md) owns status. Approve scope, the paper trace and this contract in order. Only a separate assignment starts [Sol's Resolve stage](../03_resolve/sol-handoff.md). This document defines observable behavior. No implementation or live result is claimed.

**Binding annexes** — [First visit and offer](access-and-offer.md), [media](media.md), [page and placement](page-and-placement.md), [work orders](work-orders.md), [acceptance](acceptance.md) and [browser checks](../../../../_shared/05_test/browser-checks.md). A change to any included requirement reopens that decision and its dependent tests.

**Scope baseline.** The [eight decisions](../01_init/takemix-tool-spec.md#5-decisions-for-master) define the first release. One person can create all five formats and use public self-service without joining, paying, connecting a model or opening a computer. A supported phone must demonstrate the whole free creative flow. Publishing and counting are separate choices. The [work orders](work-orders.md) identify proposed scripts, outputs, tests and the human decision at each stage.

## 1. Runtime and toolchain

Use the [specification](../01_init/takemix-tool-spec.md) for the surfaces and [file map](work-orders.md) for the single staged candidate. A fresh public checkout must support fixture tests without an account, private AIQ tree, device, remote service or secret. Use vanilla browser modules, local HTML, CSS and SVG. Pin any added dependency and its license at 03. No external fonts, trackers or remote runtime scripts.

The PWA has three boundaries. Its editor is local. A published page uses a separate approved origin with no access to draft storage. Privileged service and browser operations run outside the release. Personal material may leave only through an action the person just inspected. Public build defaults disable every optional network route until a reviewed configuration supplies it.

## 2. Single responsibility and transformation

One selected link and a person's own words become a reviewable message. Media, a hosted page and measurement are independently optional. A share prepares exactly one placement. Another audience or an edited version starts a fresh review.

| Transition | Actor and precondition | Observable result |
|---|---|---|
| Receive → draft | Person selects one reference | Show source, edit fields and save state. No source retrieval |
| Draft → composed | Person supplies a take and chooses a hook or skips it | Keep original and selected wording with revision |
| Composed → creative approval | Person checks meaning, language, claims and rights | May render local derivatives for this revision |
| Creative → format | Person selects message, card, carousel, vertical reel or landing page | Render from the same approved words. Switching formats needs no retyping. A preview causes no publication or count |
| Format → package | Person picks reviewed assets and optionally a verified page | Display final text, links, files, intended destination and count setting |
| Package → approved | Person confirms the exact preview | Freeze that payload for that placement |
| Approved → handed off | User taps copy, download or share | Record only the effect actually observed. Cancellation keeps the draft |
| Handoff → recorded | User supplies confirmation or independent evidence | Update destination history without rewriting the approved payload |
| Recorded → observed | Explicit refresh or manual aggregate entry | Show time window, source and uncertainty. Never trigger another share |

Separate approvals apply to creative meaning, a public page, measurement, a message and actual posting. A creator may review the text-only draft and final payload in one screen when identical. The destination app's send is always manual.

## 3. Input and output contract

### Capture

Inbound fields are optional UTF-8 strings `title`, `text` and `url` from a form POST to the same-origin share target or one manual paste. Bound the encoded request to 32 KiB and the decoded combined text to 8,192 Unicode code points. Reject oversized, repeated keys, files, invalid encoding and unknown fields before storage. Ignore page instructions. Do not treat a shared headline as a take.

Show distinct plausible links from all three fields. Zero leaves paste editable. Multiple require an explicit choice. Never replace a draft silently on another incoming share. Offer to save or discard first. Never read the clipboard automatically. Use a local worker for the incoming POST with a clean redirect to the editor. Keep bodies, titles and URLs out of query strings, caches and logs. If a missing worker can forward content off-device, omit the manifest share target in that release and use paste. Test this with a synthetic marker before enabling registration.

Proposed record for `submission.json` in the teaching workspace, also the import/export shape for one input. Accept exactly these four keys. Incomplete fields may remain in a local draft.

| Field | Type and bound | Rule before review |
|---|---|---|
| `url` | String, 1–2,048 code points | Absolute public HTTP(S) reference, confirmed by the person |
| `take` | String, 1–2,400 | Person's own words, nonblank |
| `cta` | String, 0–240 | Optional invitation, empty means omit |
| `language` | Enum `en` or `es` | Explicit per version |

Trim surrounding whitespace and normalize line endings to LF before counting. Retain internal whitespace. Reject control characters except LF in prose. Parse URLs with the platform parser. Reject credential-bearing, local, loopback, link-local, private, reserved network and non-web targets, malformed hosts and ambiguous literal addresses. Show the full candidate including any query or fragment. Flag apparently private or signed links for replacement. Do not strip tracking or rewrite a destination without a visible edit. Store and emit the exact confirmed reference. Never resolve redirects or fetch it automatically. Syntax checks cannot establish public availability.

`source.md` identifies the selected URL, source title, publisher, date if known, who checked it and when, supported claims and media permissions. Default `source_retrieved=false`, `verification=unchecked`. Allow commentary on unchecked material with the original link and a clear label. Exclude asserted summaries, quotations or copied art lacking evidence.

### Editing

Propose local hooks for personal observation, question and challenge based only on provided text. A person can skip, replace or write one. Keep a separate version per language. Require an explicit change for translation. Show the original and candidate side by side. Never convert personal opinion to fact, fabricate a quote or imply an endorsement.

The logical `review.json` fields are `story_id` (opaque local ID), `revision` (positive integer), `original` (submission), `source_state` (unchecked or checked), `angle` (personal, question, challenge or custom), `hook` (0–120), `selected_take` (1–2,400), `cta`, `language`, `suggestion` (null or proposed text with request revision and decision), `creative_decision` (pending, accepted or rejected) and `parent_revision` (null or earlier ID and revision). Bounds use the capture units. Store local media and placements separately by ID and revision. JSON is canonical in exported fixtures. Markdown and text are readable views.

### Optional AI on the member’s computer

Use [04d](../01_init/01_pipeline/04d-provider.md) to rehearse a manual exchange. The person can decline at every step. The public workspace must be useful without a membership receipt or paid trial.

1. **Prepare on the phone.** Show language, one instruction and only the words the member selects. Show a warning about third-party processing. Leave URLs, contact data, saved history and private notes out. Cancel creates no export. Copy only on a tap and retain the associated story ID, revision and language locally.
2. **Choose on the computer.** The member opens the AIQ-Lite ICM workspace, selects their harness and connects their own AI there. The guide asks them to check the recipient, data policy, limits and potential cost before sending. Start with a reviewed manual transfer. The app never requests credentials or calls an AI provider.
3. **Return on the phone.** The member selects the pending edit and pastes the proposed text. Match the local story, revision and language, enforce the take limit and display the original beside the suggestion. Refuse a stale, ambiguous or invalid return. Accepting an edit creates a new revision and requires another review. Rejecting preserves the original.
4. **Recover.** On refusal, timeout, unavailable model or exhausted access, keep manual editing available. No retry, provider substitution, background transfer or funded allowance. A purchase cannot turn on hosted inference.

### Compose and approve

Construct `message.txt` from hook, selected take, invitation, source URL and optional verified page URL in that order. Omit empty blocks and join with exactly two LF characters, no trailing LF. Require one unambiguous source. If prose repeats a URL or adds an unreviewed one, return to editing and identify the conflict. No silent truncation, branding, tags, referral code or translation.

For the [fictional example](../01_init/walkthrough.md), selecting the original wording with no hook or page produces exactly

```text
I would go to the library more often if it stayed open after work.

Which evening would you pick?

https://example.org/library
```

A local approval binds the story and revision, selected language, exact UTF-8 message, ordered attachment contents, captions, alt text, credit, destination intention, audience, page version and measurement setting. Store the approved snapshot, timestamp and content fingerprints. Compare actual bytes and fields immediately before handoff. A mismatch cancels approval. Editing an upstream input increments revision and invalidates all dependent unshared derivatives and approvals. Never edit an already recorded post retroactively. Repeating an unchanged render reuses its matching outputs. Do not overwrite a person's edited version.

## 4. Interface, configuration and failure semantics

The public app exposes visible controls. No command line, environment secrets, stdin or process exits apply to the phone. The optional private driver has a [separate interface](../../../../_shared/05_test/browser-checks.md). Treat text as inert data. Apply context-aware escaping. Reject unknown schema versions, keys and values before effects.

| Operation | Allowed effect | Failure and recovery |
|---|---|---|
| Save, reopen, delete | Write on deliberate save to local IndexedDB, atomically store the revision, confirm removal of the selected draft and its local derivatives | On denial, quota or interrupted write, preserve last committed version and in-memory edits. Warn before leaving. Offer copy or export. Local deletion does not retract a publication |
| Install or update | Cache versioned public shell assets only | Failed update retains the previous usable shell. Keep saved drafts readable or stop with export and rollback. Site-data clearing can remove local drafts |
| Render | Local derived files only. Use [media limits](media.md) | On missing capability, overflow or partial output, keep source and mark incomplete. Offer a simpler format and re-review |
| Publish or count | Only the [approved service operations](page-and-placement.md) | Default disabled. Preserve a pending receipt on uncertainty. Reconcile before retry. Offline works without any page |
| Copy or share | User gesture on current approval. Send one reviewed text value plus supported selected files | Denied clipboard → selectable text. Unsupported files → reviewed download sequence and explicit manual assembly. Cancel → no send claim. No background retry |
| Guided help | Free, public English and Spanish help at every step. Show one symptom, one check and a recovery. No remote control | If video or installation fails, use the illustrated text steps. Resume the same task without signing up |
| Join or review paid help | Follow the [offer sequence](access-and-offer.md) after value. A separate project route receives no draft or placement data. Use synthetic receipts only in 04e | Skipping the waitlist or trial leaves all self-service available. Skip all upsells to keep the $1 base order. No live charge from this contract |

No service setting alone is permission. Keep failures actionable and free of raw payloads. Expose saved, pending, canceled, failed and unknown distinctly. No automatic resend, provider switch or paid fallback.

## 5. Edge cases and constraints

- Shared URLs may point to private groups. Ask the person to review visibility before publishing any link or excerpt. A group label stays local. Mark a new page as public even when the intended chat is private.
- If the destination changes attachment order, suppresses a link or opens a different audience, stop and reassemble manually. Require a fresh decision before sending. Never assume the app can read the chosen destination.
- Separate a direct share from optional attribution. A local preview, bot request, reload, source activation and a platform-reported click have different meanings. See the [counting rules](page-and-placement.md).
- Keep focus visible, controls keyboard-operable, both languages usable at narrow width and zoom, and speech equivalence for graphics. Offer captions, transcript and reduced motion. No auto-playing sound.
- Waitlist membership, signup contacts, content and analytics have separate storage and permissions. Joining is free and voluntary. The seven-day paid service covers hands-on help with setup and automation. Only acceptance of that $1 offer starts optional upsells. Neither membership nor payment enables tracking, advanced analytics, AI access or automatic renewal.

## 6. Reference implementation

[Work orders](work-orders.md) map the earlier Android receiver, editorial workshop, renderers, publication rehearsal and landing service to each new boundary. Reuse test ideas and documented behavior. Check provenance and redistribution rights before importing any code, illustration or font. There is no approved public implementation.

## 7. Verification and definition of done

Each [acceptance case](acceptance.md) needs the exact input revision, command or manual procedure, observed result, evidence location and one of pass, fail, blocked or untested. Keep fixture, device and live evidence separate. A static story page must work without counters. An instrumented build must demonstrate attribution and withdrawal on its approved test host. A canceled share must preserve the approved draft without fabricated confirmation.

**Evidence to accept the full scope.** Require all five outputs from one take, actual play of the captioned reel on a supported Android phone, bilingual recovery without coaching, a direct unmeasured share and a separately authorized two-link rehearsal with withdrawal. Record a partial result if phone or service proof is withheld. Future analytics, an advanced editor and real commercial transactions are outside this release test.

The build is complete only when every included slice has an approved candidate, an independent offline result, scoped device evidence and an accepted return. Exclusions and unsupported formats must be visible. A release recommendation does not authorize publication. Return the smallest failing example to its originating card and rerun affected tests after correction.
