---
type: tool-spec
tool: mytake
revision: 5
status: in-review
---
# MyTake · AIQ-Lite tool specification

[Blueprint](takemix-blueprint.md) · [Contract](../02_contract/takemix-contract.md) · [Review desk](../../CONTEXT.md)

## 1. Runtime and toolchain

**Component** — One Android-first progressive web app (PWA) plus optional, independently authorized services. Stage the candidate at `agents/builder/outputs/orchestration/takemix/04_execute/mytake/`. Master chooses the sole release location after acceptance. The public build must work from the public repository alone.

| Surface and entry | Proposed minimum | Allowed effects |
|---|---|---|
| `web/index.html` via HTTPS, home-screen launch, incoming share or paste | Semantic HTML, vanilla CSS, SVG, JavaScript modules, web app manifest, service worker, IndexedDB | Save and clear local drafts. Use a device chooser, download or clipboard only on a tap |
| `web/editor.js` | Local templates, English and Spanish dictionaries, no external fonts or framework required | Compare original and proposed changes, one story at a time |
| `web/art.js` and `web/reel.js` | Local SVG templates, raster export, browser media capability check | Generate a card, three ordered images, storyboard, captions and a supported local video export |
| `web/page.js` | One template with a plain HTML/CSS render and original SVG assets | Preview and download a static page. Keep publishing distinct from rendering |
| `web/placements.js` | Local records plus an optional first-party service interface | Record intended destination, observed handoff, separately supplied evidence and aggregate counts |
| `workspace/` and `web/suggest.js` | Public ICM instructions and a manual copy and paste exchange with the member’s computer | Prepare selected text, compare a returned suggestion, never log in or call a model from the phone |
| `help/` and `web/templates/welcome.html` | Bilingual guide with a symptom chooser and a separate member invitation | Local troubleshooting, contact-free test join and synthetic offer states. No live checkout |
| Optional media workstation | Reviewed FFmpeg and ffprobe for transcode and verification. Evaluate existing editing and imaging adapters before adding one | Use approved local files only. Preserve source recordings. The free share flow remains independent |
| Optional host tooling | Evaluate the Goose **programming language** for a small static template renderer in Resolve | Require a demonstrated compiler, version, file support and parity fixture before selecting it. Never require a compiler on the phone |
| Review tools | Chrome DevTools, a constrained AXI driver and local axe-core accessibility checks. Firefox and Android are distinct targets | Synthetic tests and sanitized evidence. Private assistance stays separate from the public app |

Resolve records versions actually tested, license, install source, size and device/browser matrix. No browser, encoder, language toolchain, provider, production origin or package version is certified by this document.

**Delivery decision** — The free direct share must pass independently. Full MyTake acceptance also requires a playable reel on at least one approved Android target and a measured two-link rehearsal on an approved host. The service is optional per user. Users may still skip both features. If a host or encoder is withheld, label the result a partial build and list the blocked tests. Commercial eligibility, checkout and the private operator runner are separate from this proof.

## 2. Single responsibility and transformation

Turn a reference and a person's own opinion into an explicitly reviewed share. One local draft can produce several independently approved placements. Render just the selected formats from the same approved wording. Preserve the draft when switching templates. The draft and placement histories are stateful.

| Operation | Inputs | Visible result and boundary |
|---|---|---|
| Receive | A shared title, text or URL, or deliberate paste | Choose a single editable source. No fetch, automatic clipboard read, upload or submission |
| Explain | Source, personal take, language, optional CTA and audience | Original, up to three hooks, custom text and accepted version. Label unchecked sources |
| Suggest | Deliberately selected wording, language and one instruction | Preview what leaves. Copy to the member’s computer. Paste a reply into the matching draft, compare, edit, accept or reject |
| Make | Approved angle, rights-cleared material and theme | Text, card, carousel or original captioned reel. Offer local SVG if a photo cannot be used |
| Render | Public selection, source credit and language | Isolated static preview, optional downloadable page and independently authorized publication |
| Review | Actual message, source, ordered files, intended audience and page URL if used | Inspect exact payload. A change expires the approval |
| Hand off | Approved version and explicit tap | Copy, save files or open the share chooser. The user completes the send and records the actual destination if known |
| Observe | Placement-specific link, opt-in and observation window | Opens, source activations and optional channel-reported counts with separate labels. Unknowns stay visible |
| Recreate | Selected original or authorized master | Fresh draft with lineage and a new review. Never copy somebody else's reel from a URL |

**Producers and consumers** — [Master and specialists](../../../../../../../aiq/agents/CONTEXT.md) demonstrate the same boundaries through files. The user remains the editor, approver and sender. No agent, social API or desktop bridge sits in the free path.

### Optional AI and services

For AI help, the member opens the public AIQ-Lite ICM workspace on a computer, chooses a harness and connects their own AI there. Recommend Codex. Show OpenCode with a currently available free model as an alternative for occasional sharing. Recheck availability, limits, privacy and potential cost before recommending a specific model. Keep credentials in the chosen harness. ChatGPT plan access and separately billed API usage are distinct. Never imply included API credit or fall back to paid usage.

Start with a manual exchange of approved text for 04d. The member controls how it moves between devices. No automatic sync, provider integration, trial credits, hosted inference or AI account on the phone. Exercise both paths with synthetic replies, including unavailable access. The [editing contract](../02_contract/takemix-contract.md#editing) controls the return.

An optional first-party publisher serves reviewed pages and aggregate counts under [separate service gates](../02_contract/work-orders.md#service-work-separate-from-the-public-candidate). A direct share needs neither. Keep the [waitlist and paid help](../02_contract/access-and-offer.md) independent. Neither service receives private draft history.

### Installation and help

| Symptom | First check | Recovery the person can see |
|---|---|---|
| Install is missing | Confirm browser and approved HTTPS address | Open in the supported browser or continue in the tab. Reopen from the icon to test install |
| Missing share destination | Check if the source can share a link | Paste, confirm the extracted reference, continue |
| Share canceled or copy denied | Reopen the current draft | Select text manually, save and retry only by choice |
| AI access unavailable | Check the selected harness on the computer | Keep the phone draft. Offer manual editing and public alternatives without retrying |
| Video unavailable | Open the matching transcript | Resume the numbered step after switching apps |
| iPhone | Choose feedback | Offer a private route and a public contribution route |

Provide help before installation and an **I'm stuck / Necesito ayuda** action on every step. Use one symptom, one check, an illustrated recovery, a proof of success and a way to resume. Provide the same steps in English and Spanish, with screenshots, captioned video, transcript and a written fallback. Keep account actions, remote control, browser debugging, USB and automatic diagnostics collection out. Users can inspect and deliberately share a scrubbed report of app version, OS major version, step and error category.

## 3. Tool type and deployment

The public UI, local libraries and static renderer have no CLI requirement. The optional operator driver uses AXI command semantics. See the [browser test contract](../../../../_shared/05_test/browser-checks.md). Existing media CLIs retain their reviewed interfaces. Avoid new wrappers until a gap is demonstrated.

Browser installation comes first. Provide paste, manual copy and text-only export independently of feature detection. Cache only the public app shell. An inbound share must pass the inactive-worker privacy check before registration. Package documentation, fictional fixtures, tests, contribution and security guides, reviewed license and credits. Report first visitor evidence to start a separate Play test proposal. A live domain, DNS updates, store distribution and external invitations have separate authorities.

## 4. References

- [Paper trace](walkthrough.md), [behavioral agreement](../02_contract/takemix-contract.md), [work orders and prior script map](../02_contract/work-orders.md).
- Checked 23 December 2026 UTC for D3 — [Codex project instructions](https://developers.openai.com/codex/guides/agents-md/), [authentication and billing routes](https://developers.openai.com/codex/auth/), [OpenCode instructions](https://opencode.ai/docs/instructions/) and [model availability](https://opencode.ai/docs/console/models/#free-models). Verify the chosen route at use. No inference test is claimed.
- Luisfe Inbox supplied shared text extraction and bilingual form behavior. The earlier workshop, SVG renderer and landing prototype supply comparison cases. Their deployment settings and private datasets stay outside Lite. The earlier delivery check remained unresolved. No Lite test inherits an earlier pass.
- Checked 23 December 2026 UTC for design constraints — [Chrome incoming shares](https://developer.chrome.com/docs/capabilities/web-apis/web-share-target), [browser share outcomes](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/share), [Android inspection](https://developer.chrome.com/docs/devtools/remote-debugging/), [Firefox transports](https://firefox-source-docs.mozilla.org/remote/) and [axe-core](https://github.com/dequelabs/axe-core). Recheck the actual targets at Resolve.

## 5. Decisions for Master

Luis chose these directions for Card 00 on 23 December 2026 UTC. This table is the scope for review. The final column names evidence to collect later. No implementation, service activation or publication is authorized by these choices.

| ID | Decision for the first release | Work order and proof |
|---|---|---|
| D1 | Free Android-first creation, save, review and manual sharing. Show the waitlist invitation only after a useful result. No required signup, AI, desktop or payment. | 04a–04c, 04e · T01–T06, T15. Confirm browser versions, save behavior and paste fallback at 03. Plan Play testing at first visitors. |
| D2 | AIQ-Lite by Luisfe is the product. MyTake is the story-sharing entry point. Use **Share → MyTake**, keep credit visible and distinguish opinion from source. | 04b, 04e, 04f · T02, T05, T15, T18. Verify naming, rights and both language paths before release. |
| D3 | Optional AI uses the member’s own computer, ICM workspace, harness and AI access. Recommend Codex and explain OpenCode and free options. No hosted AI at launch. | 04d · T14. Check manual exchange, unavailable access and late replies. |
| D4 | All self-service materials stay public. Invite voluntary early membership after value. Offer hands-on setup and automation help for $1 for seven days. Show optional upsells immediately after trial acceptance. | 04e · T15–T16. Simulate only. Approve service limits, start, end, refunds and add-ons before checkout. |
| D5 | Use a personal GitHub repository for AIQ-Lite. Welcome optional feedback, stars and pull requests. | 04f · T18. Confirm handle before first post, verify links, license, ICM credits and security contact. |
| D6 | Free guided installation and troubleshooting in English and Spanish. Keep private browser assistance separate. | 04e · T15, T17. Recover from missing Share in both languages without operator tools. |
| D7 | One take, five free formats through templates. Message, card, three-slide carousel, captioned reel and landing page. Advanced editor deferred. | 04c–04c3 · T05–T09. Verify phone playback, approved art, local renderer and unchanged wording. |
| D8 | Per-destination history and optional aggregate counts, off by default. Tease possible future comparisons and trends only with the early waitlist. | 04c4–04c5, 04e · T10–T13, T16. Approve origin, access, logging and retention separately. Prove two links and withdrawal at S3. |

[Review the decisions](01_pipeline/00-scope.md) · [Read the worked example](walkthrough.md) · [Review all test cases](../02_contract/acceptance.md)
