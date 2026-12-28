---
type: tool-spec
tool: mytake
revision: 6
status: proposed
---
# MyTake · Architecture for review

[Blueprint](mytake-blueprint-v6.md) · [Paper walkthrough](mytake-walkthrough-r2.md) · [v5 specification](takemix-tool-spec.md) · [Queue](01_pipeline/README.md)

This proposal keeps one public product and one Builder dossier. The [v5 contract](../02_contract/takemix-contract.md) remains pending against its original inputs. No implementation, schema, provider, service or commercial terms are approved here.

## 1. Runtime and toolchain

| Surface | Proposed responsibility | Evidence needed before choosing the delivery route |
|---|---|---|
| Android-first PWA | Accessible HTML controls, local drafts, paste, review, file export and manual sharing. Cache the public shell only. | Offline recovery after installation, inactive share worker safety, a real locally produced and played captioned reel |
| Graphics and motion | Goose compiled to C owns geometry, time, easing and interpolation. Evaluate ThorVG through its C interface for drawing. | Compare the same approved scenes on phone and workstation for text fit, accents, paths, color, frame timing, memory, size, license and export fidelity |
| Web delivery | Evaluate a browser build of the shared renderer via WebAssembly. Also evaluate templates prepared by Goose with local text and media slots. | Prove user-specific text, reflow, offline playback and export on Android. If neither route works, reopen the decision. No workstation requirement or second handwritten motion engine |
| Page generation | Convert a restricted Markdown selection into semantic HTML with local CSS and approved media. | Inspect public fields and links. Open without scripts or a network. Reject raw HTML, remote embeds, unsafe URLs and missing assets |
| Optional workstation | Generate procedural assets, produce variants and assemble longer VSLs. Use FFmpeg for encoding, ffprobe for inspection and OpenReel for optional editing. | Verify tool availability and rights separately. An editor connection or a workstation export cannot satisfy the phone test |

The browser presents controls and handles storage, playback and encoding. Keep reusable motion equations in Goose. A proposed drawing backend must demonstrate its C interface against this workload before selection. Do not assume it provides the editable SVG export required by the [media annex](../02_contract/media.md).

## 2. Single responsibility and transformation

Turn one reviewed source into a set of inspectable outputs. Each derivative carries the source revision, language, selected design revision, approved copy and asset credits. Review the actual result again for each destination.

### Keep three inputs distinct

Treat the graphics and motion foundation as a reusable Workbench responsibility in ICM. Its instructions name the design revision, required inputs, expected outputs and human check. Return a still, a motion preview or an explicit gap, with rights and review evidence. Keep the foundation independent of a particular story, campaign or image provider.

1. **Design Markdown** defines typography, palette, contrast, geometry, spacing, safe areas, composition, motion and reduced-motion alternatives. Reuse a named revision across productions. A change creates a new design revision.
2. **Editorial source** holds one personal take or one separate campaign brief. For a campaign, include the supported claim, intended audience, CTA, approved variants, rights and experiment question. Preserve the original and selected wording. The public page receives only approved public fields.
3. **Scene description** chooses assets, poses, beat lengths, captions and named motion with bounded parameters. For example, reveal a chair over three seconds and hold the invitation. Keep executable code, interpolation formulas and provider instructions out of the description.

The Markdown authoring layer does not replace the existing personal draft records. The page generator and graphics renderer consume the same selected content. A card and a vertical reel can use different layouts while preserving meaning. Cut the VSL from approved scenes and narration. Keep a readable transcript and a skippable player. Recheck claims and CTA when shortening copy.

### Approval and recovery

A shared edit invalidates affected unsent derivatives. A local destination edit invalidates only that row. Preserve previous versions and posted records. Preview, hosting, counting, sending, connecting a service and spending each require their own decision. Keep a failed render editable. On an uncertain handoff, reconcile the outcome before retrying.

## 3. Deployment and integrations

**Public use.** Build from the public repository alone. An Android user can complete all five formats with no account, compiler, AI, contact details, desktop or payment. Include bilingual setup, manual alternatives, design sources and rights information.

**Independent campaign.** On their own workstation, a person should be able to [rebuild and adapt all four outputs](mytake-walkthrough-r2.md#rebuild-the-campaign-from-public-files) for their own business. Supply the editable inputs, local production steps and reuse terms for each included asset. No private AIQ component, phone pairing, signup, paid provider or support session may be required. Publishing and measurement remain separate choices.

**Optional connection.** Start with a manual, inspectable exchange. A person may select their own workstation over Tailscale or use a separately authorized ADB companion over USB. Show the target, exact selection and intended operation. Keep AI text exchange limited to selected wording, language and instruction. A render request needs its own approved asset selection. Never transfer draft history or style memory. Reject stale returns. Disconnection leaves the local version usable. A working terminal bridge alone establishes no MyTake integration.

**Images and costs.** Prefer original procedural art or cleared local assets. Evaluate existing Image-AXI and Cloudflare for optional workstation generation. Compare fal.ai and other candidates using dated pricing, usage rights, total spend per usable output, latency and review quality. SearXNG-AXI and Sonar Pro are research candidates. Verify availability and primary pricing sources first. A visual reference grants no reuse rights. No hosted inference at launch, silent provider change, billable retry or cost without approval.

**Distribution.** Start with human-reviewed Facebook posts and carousels. Keep personal Facebook sharing manual. Give each placement a separate history. Add channels only after checking format support and evidence for that destination. Hosting and aggregate link counts retain the separate [service reviews](../02_contract/work-orders.md#service-work-separate-from-the-public-candidate).

**Optional MoA.** Off until the author activates it for a named account and authorized posts. Show that comment analysis defaults on after MoA activation. Allow opt-out before activation or later. When disabled, omit comment text from subsequent collection and analysis. Request only supported read access through Postiz or a direct API. Check permissions, redaction, retention, deletion and revocation separately. No automatic posting or replies. Missing access leaves manual aggregates or unavailable results. RSS and push reporting come later.

**MAB.** Receive aggregate observations and summarized themes through Master. Compare variants, coverage and time windows. Propose one change for human review. Keep raw comments, reader identities and the author's local style choices outside the experiment. The optional review of earlier content for style remains a distinct permission limited to author-selected eligible posts. What proves a share and how many qualify are separate open questions.

### Measurement boundaries

| Question | Evidence | Limit |
|---|---|---|
| Did a campaign reach anyone? | Platform-reported reach or impressions by placement and interval | Preserve the platform's unit. An open may include reloads |
| Did a visitor try MyTake? | An explicitly measured campaign CTA activation | Does not establish creation or posting |
| Did someone get value? | First reviewed save, copy, export or observed handoff | Local by default. No upload to qualify. Cancel alone is insufficient |
| Did someone join or pay? | Separate voluntary join receipt, explicit trial choice and confirmed payment receipt | Joining, accepting terms and paying are separate actions |

Personal link counting stays off by default even when MoA is active. Keep story, destination, reader and membership records separate. Never infer a cross-service funnel from unrelated totals. A conversion rate needs comparable units, an approved denominator and window, and adequate coverage. Show unavailable when they are missing. KPI priority and any new aggregate measurement require a human decision.

## 4. References and ownership

Use [prior behavior](../02_contract/work-orders.md) for intake, bilingual editing, ordered cards, stale approvals, landing previews and metrics import. The existing publishing adapter and manual evidence examples do not demonstrate automated comment retrieval. Recheck licenses and live capability before reuse. Keep private operations and real observations outside the public repository.

| Responsibility | Proposed contributor |
|---|---|
| Product scope, creative direction and final approval | Luisfe |
| Architecture, integration, visual references and design validation | ChatGPT |
| Foundational creative Markdown | Fable Highest |
| Later schemas, JSON structures and contracts | Claude Code |
| Later payloads and implementation verification | Codex Astra |
| Bounded execution or local review | OpenCode |

Master assigns one writer at a time and obtains an independent check. Reconcile earlier Sol and Luna assignments before any future dispatch. No agent approves its own output.

## 5. Decisions for Master

| Prior decision | Carry forward or revisit |
|---|---|
| D1, D5, D6 | Keep free creation, personal repository ownership and public bilingual help. Extend help for optional connections. |
| D2 | Keep AIQ-Lite by Luisfe and MyTake. Explain how public self-service introduces the pre-alpha AIQ suite. |
| D3 | Keep manual editing and the user's own AI. Review any broader workstation transfer separately. |
| D4 | Keep voluntary membership after value and the proposed seven-day setup service. No automatic renewal or Premium entitlement. |
| D7 | Keep all five free formats. Review renderer delivery and the separate campaign VSL. |
| D8 | Keep basic history and optional counts. The [v5 limits](../02_contract/page-and-placement.md) exclude launch funnels and platform connections. Review campaign measurement and MoA separately before inclusion. |

Full v5 evidence still requires the Android reel and a separately authorized two-link measurement rehearsal with withdrawal. [T01–T18](../02_contract/acceptance.md) remain unrun. Additional proposal checks belong in later review. The revised queue does not start Resolve.
