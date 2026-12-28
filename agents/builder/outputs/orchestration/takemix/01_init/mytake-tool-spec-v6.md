---
type: tool-spec
tool: mytake
revision: 6
status: approved
approved: 2026-12-28
---
# MyTake · Architecture for review

**Held on 28 December 2026.** [Scope v7](mytake-scope-v7.md) comes first.

[Blueprint](mytake-blueprint-v6.md) · [Paper walkthrough](mytake-walkthrough-r2.md) · [v5 specification](takemix-tool-spec.md) · [Queue](01_pipeline/README.md) · [Stage checkpoint](STATE_01.md)

This design, approved on 28 December 2026, keeps one public product and one Builder dossier. The [v6 contract](../02_contract/mytake-contract-v6.md) is held until [scope v7](mytake-scope-v7.md) is decided, and the [v5 contract](../02_contract/takemix-contract.md) is a reference. No implementation, schema, provider, service or commercial terms are approved here. The approved text is at commit `2e25a986`.

## 1. Runtime and toolchain

| Surface | Proposed responsibility | Evidence needed before choosing the delivery route |
|---|---|---|
| Android-first PWA | Accessible HTML controls, local drafts, paste, review, file export and manual sharing. Cache the public shell only. | Offline recovery after installation, inactive share worker safety, a real locally produced and played captioned reel |
| Studio (workstation) | [Lobster](lobster-STATE_01.md), a programming language, owns geometry, time, easing, interpolation and procedural art. It writes a scene package. | P1 and P5 below |
| 3D studio (workstation) | [Blender](blender-STATE_01.md), driven by Python scripts, renders [3D plates](#3d-plates). | P6 below |
| Desktop tools (workstation) | [Goose](goose-STATE_01.md) builds native programs, such as a review window, and optional heavy procedural work. | No proof proposed yet |
| Player (phone and workstation) | A small C library reads the package and fits words and media into their slots. It draws with [ThorVG](c-STATE_01.md). The app runs it as WebAssembly (WASM, compiled code that runs in a browser). The workstation runs it natively. | P2 and P3 below |
| Gate and packager | Rust code [checks untrusted input](#what-the-gate-accepts) and writes MP4 video. It runs natively on the workstation, where it offers a command line, and as WASM on the phone. | P4 below |
| Browser | HTML, CSS and JavaScript hold controls, drafts, review, video encoding through WebCodecs (the browser's built-in encoder interface) and sharing. MP4 is preferred. WebM stays allowed through the browser recorder, as the [media annex](../02_contract/media.md) says. | Offline recovery after installation, inactive share worker safety, a locally produced and played captioned reel |
| Page generation | Convert a restricted Markdown selection into semantic HTML with local CSS and approved media. | Inspect public fields and links. Open without scripts or a network. Reject raw HTML, remote embeds, unsafe URLs and missing assets |
| Optional workstation | Generate procedural assets, produce variants and assemble longer VSLs. Use FFmpeg for encoding, ffprobe for inspection and OpenReel for optional editing. | Verify tool availability and rights separately. An editor connection or a workstation export cannot satisfy the phone test |

The progressive web app (PWA) is a website that can be installed and can work offline. Cache its public shell only. Threads in WASM stay off at first because they need security headers that can break popup windows.

The phone runs no scene language. It plays sampled data, so the studio language can change without changing the app.

### Scene package

A scene package is the approved output of the studio. It is data only, with no executable code and no formulas.

| Field | Content |
|---|---|
| Format version | Which player can read it |
| Tracks | Approved positions and other values sampled at 30 frames per second. A 12-second scene has 360 samples per track |
| Shapes and palette names | What is drawn and which named colors it uses |
| Text slots and media slots | Named places with bounds for the author's words and pictures |
| Reading order and reduced-motion variant | How it reads aloud and how it looks with little movement |
| Fingerprint | A short value computed from the content, so a changed file can be detected |
| Credits | Source and terms for each included asset |

#### Video plates

This is proposed and untested.

- The C player does not decode video. It gets one still frame for the current time, and that frame fills the media slot.
- In the browser, WebCodecs `VideoDecoder` decodes the plate clip. On the workstation, FFmpeg does.
- Every video plate ships with a poster still, which the [FFmpeg step](#what-the-gate-accepts) saves.
- A clip shorter than its scene holds its last frame by default. A scene may name a loop instead.
- With reduced motion, the player shows the poster.
- If decoding fails on a phone, the player shows the poster and says so.

The player only looks up samples. It holds no easing equations. An author without Lobster can change words, palette and media in a published package. Changing motion or beat lengths needs Lobster.

### What each language does

| Part | Does | Does not |
|---|---|---|
| [Lobster](lobster-STATE_01.md) | Hand-edited motion, text, effects and procedural art. Writes the scene package | Run on the phone |
| [C](c-STATE_01.md) | Reads the package, fits text, draws with ThorVG | Define motion |
| [Rust](rust-STATE_01.md) | Checks input and fingerprints, writes MP4, offers the command line | Draw anything in the product |
| Browser | Controls, drafts, review, encoding, sharing | Hold a second motion engine |
| [Python](genai-STATE_01.md) | Connects AI image and video tools on the workstation and drives [Blender](blender-STATE_01.md) | Run in the phone app |
| [Goose](goose-STATE_01.md) | Native desktop tools and optional heavy procedural work. Exchanges files with Lobster | Run on the phone |

ThorVG is the only planned renderer. ThorVG is written in C++ inside, and we write no C++. If it fails on the phone, a small Canvas 2D drawer (the browser's own drawing surface) plays the same package. The studio stays the source either way.

### 3D plates

Blender is the proposed 3D studio. Python scripts read an editable scene file that holds text, colors, camera and assets. EEVEE, Blender's fast renderer, makes drafts. Cycles, its slower light-tracing renderer, makes final shots. A render is an image or short clip. It enters a media slot of the scene package through the Rust gate, exactly like an AI plate. The phone needs no 3D engine. The player draws words, source credit and brand shapes on top, so they are never part of the render.

Each 3D plate carries a credits record: models, textures, fonts, their licenses, the Blender version and the script revision. A third-party item with unclear terms holds the plate.

The five free phone formats never require Blender. Published ready-made plates can be used on the phone.

Interactive 3D on the phone is deferred to a later release. The candidate is [Three.js](https://github.com/mrdoob/three.js/) (MIT license), a 3D library for web pages. Blender would feed it glTF files, a standard 3D model format.

### What the gate accepts

The gate is the same Rust code on the workstation and on the phone. SVG is a text format for vector pictures. The [media annex](../02_contract/media.md) limits still apply.

- A person's picture, or a still plate from AI or 3D, is a PNG or JPEG of at most 5 MiB and 16 megapixels. Its metadata is removed. A corrupt image is refused.
- People cannot supply their own SVG. SVG comes only from our own published packages, and the gate still checks it.
- A corrupt or oversized package, a script and a remote reference are refused.
- A clip for a [video plate](#video-plates) must be MP4 with H.264 video and no audio track. The maximums are 12 seconds, 1080 by 1920, 30 frames per second and 20 MB. Smaller clips and lower frame rates are allowed.
- Before the gate, the workstation resizes a clip, strips its audio and re-encodes it with FFmpeg. This step also saves the clip's poster still.
- A clip that still breaks these rules is refused, with the file name and the reason. These clip limits are proposals to be fixed in Contract.

### AI generation aid

AI images and video are an aid on the workstation only. The studio may look at an AI image as a visual reference. A plate goes through the gate into a media slot of the player. Use AI for reference frames, textures, background plates, storyboard ideas and short background clips. Never use them for words, logos, source credit, claims, faces of real people or evidence about a news story. Our renderer draws text and brand shapes over the plate. The five free phone formats use no AI. Every campaign output has a route without AI, using procedural Lobster art or our own 3D plates.

Each AI asset carries this provenance record: tool, model id, date, prompt, input images and their rights, terms link, cost, human edits, reviewer and an "AI-generated" label. Each operator approves their own paid runs with a spending cap. For our campaigns, Luisfe approves them. There is no automatic retry and no provider switch. Promise adopters no exclusive rights on raw AI output. [Candidates, prices and sources](genai-STATE_01.md) are recorded once.

### Proofs before the renderer is accepted

These are proposed tests for later stages. Each needs separate approval. None has been run. The targets are proposals for Luisfe, not measurements.

| Proof | Must show |
|---|---|
| P1 | Lobster samples one clock scene without manual steps and writes a package. The same input gives the same fingerprint |
| P2 | The C player draws that package natively and in WASM. Compare frames 0, 180 and 359 |
| P3 | One real Android phone fits long Spanish text with accents, plays offline, exports a 1080 by 1920, 12-second MP4 and plays it back. The scene includes one [video plate](#video-plates). Proposed targets: download under 1.5 MB compressed, export under 60 seconds |
| P4 | Rust, natively and in WASM, refuses everything [the gate must refuse](#what-the-gate-accepts) |
| P5 | A stranger rebuilds the package from public files on a clean workstation |
| P6 | Blender renders one 4-second, 1080 by 1920 clock clip headless (with no window) from the public scene file, twice, with the same look. The gate accepts it as a [video plate](#video-plates). The player draws the words over it |

If P2 or P3 fails, use the Canvas 2D fallback on the same package. If P1 fails, try the same scene in Goose, then Python. The package format does not change. If P6 fails or is too slow, use the Lobster scene without 3D. P6 does not block the free phone formats.

## 2. Single responsibility and transformation

Turn one reviewed source into a set of inspectable outputs. Each derivative carries the source revision, language, selected design revision, approved copy and asset credits. Review the actual result again for each destination.

### Keep three inputs distinct

Treat the graphics and motion foundation as a reusable Workbench responsibility in ICM. Its instructions name the design revision, required inputs, expected outputs and human check. Return a still, a motion preview or an explicit gap, with rights and review evidence. Keep the foundation independent of a particular story, campaign or image provider.

1. **Design Markdown** defines typography, palette, contrast, geometry, spacing, safe areas, composition, motion and reduced-motion alternatives. Reuse a named revision across productions. A change creates a new design revision.
2. **Editorial source** holds one personal take or one separate campaign brief. For a campaign, include the supported claim, intended audience, CTA, approved variants, rights and experiment question. Preserve the original and selected wording. The public page receives only approved public fields.
3. **Scene description** chooses assets, poses, beat lengths, captions and named motion with bounded parameters. For example, reveal a chair over three seconds and hold the invitation. Keep executable code, interpolation formulas and provider instructions out of the description. Lobster turns an approved description into the [scene package](#scene-package).

The Markdown authoring layer does not replace the existing personal draft records. The page generator and the player consume the same selected content. A card and a vertical reel can use different layouts while preserving meaning. Cut the VSL from approved scenes and narration. Keep a readable transcript and a skippable player. Recheck claims and CTA when shortening copy.

### Approval and recovery

A shared edit invalidates affected unsent derivatives. A local destination edit invalidates only that row. Preserve previous versions and posted records. Preview, hosting, counting, sending, connecting a service and spending each require their own decision. Keep a failed render editable. On an uncertain handoff, reconcile the outcome before retrying.

## 3. Deployment and integrations

**Public use.** Build from the public repository alone. An Android user can complete all five formats with no account, compiler, AI, contact details, desktop or payment. Include bilingual setup, manual alternatives, design sources and rights information.

**Independent campaign.** On their own workstation, a person should be able to [rebuild and adapt all four outputs](mytake-walkthrough-r2.md#rebuild-the-campaign-from-public-files) for their own business. Supply the editable inputs, local production steps and reuse terms for each included asset. Published packages are enough to change words, palette and media. Changing motion uses Lobster on their workstation. No private AIQ component, phone pairing, signup, paid provider or support session may be required. Publishing and measurement remain separate choices.

**Optional connection.** Start with a manual, inspectable exchange. A person may select their own workstation over Tailscale or use a separately authorized ADB companion over USB. Show the target, exact selection and intended operation. Keep AI text exchange limited to selected wording, language and instruction. A render request needs its own approved asset selection. Never transfer draft history or style memory. Reject stale returns. Disconnection leaves the local version usable. A working terminal bridge alone establishes no MyTake integration.

**Images and costs.** Prefer original procedural art or cleared local assets, within the [AI generation aid](#ai-generation-aid) limits. Start with our existing image and search helpers, which need restoring and retesting. Then compare them with fal.ai, Sonar Pro and other candidates. Compare dated prices, usage rights, cost per usable picture, waiting time and review quality. Check that each candidate is available and read its own price page first. A visual reference grants no reuse rights. At launch the product runs no AI model on a server for users. No provider changes silently, no paid request repeats by itself and nothing costs money without approval.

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

The table records earlier assignments. The recommended change is [00.3](#recommendations). Master assigns one writer at a time and obtains an independent check. Reconcile earlier Sol and Luna assignments before any future dispatch. No agent approves its own output.

Since approval, 28 December 2026: 00.3 is approved and retires these assignments.

## 5. Decisions for Master

| Prior decision | Carry forward or revisit |
|---|---|
| D1, D5, D6 | Keep free creation, personal repository ownership and public bilingual help. Extend help for optional connections. |
| D2 | Keep AIQ-Lite by Luisfe and MyTake. Explain how public self-service introduces the pre-alpha AIQ suite. |
| D3 | Keep manual editing and the user's own AI. Review any broader workstation transfer separately. |
| D4 | Keep voluntary membership after value and the proposed seven-day setup service. No automatic renewal or Premium entitlement. |
| D7 | Keep all five free formats. Review renderer delivery and the separate campaign VSL. |
| D8 | Keep basic history and optional counts. The [v5 limits](../02_contract/page-and-placement.md) exclude launch funnels and platform connections. Review campaign measurement and MoA separately before inclusion. |

### Recommendations

Luisfe approved every row on 28 December 2026. All of it is untested.

| Item | Recommended | What it means | Alternative |
|---|---|---|---|
| 00.2 Paid help | $1 covers seven days of hands-on help with one setup or automation problem, by message, plus one recheck. | Every required step stays in the free guide. This narrows the wording of [D4](takemix-tool-spec.md#5-decisions-for-master) and of the [invitation](walkthrough.md#12--the-invitation). | Keep D4's wider wording with no limit of one problem. Support work could grow. |
| 00.3 Who does the work | Luisfe approves. Opus is architect. Sonnet 5.6 subagents (helper AI sessions) do reads and writes, and a different subagent checks. | Luisfe asked for this on 28 December 2026 for project threads. The earlier ChatGPT, Fable, Codex, gpt-6.2-sol and gpt-6-luna assignments need Luisfe's explicit retirement. | Keep the [earlier assignments](#4-references-and-ownership). |
| 00.4 Shared design | Reuse type roles, two palettes, spacing, safe areas, named motions and reduced-motion versions. | Words, art, call to action and beat lengths are chosen for each production. | Design each production from the start. It takes longer and looks less consistent. |
| 00.5 Renderer tests | Accept the drawing software only after reviewing [tests P1 to P6](#proofs-before-the-renderer-is-accepted). | A failed P6 drops only the 3D plates. | Leave 3D plates and P6 out of the first release. |
| 00.6 Campaign outputs | One approved brief yields exactly four outputs: post, carousel, landing page and 12-second video. | A longer sales video comes later. | Add the longer video now. It adds work and review. |
| 00.7 What leaves the phone | Only selected words, one instruction and approved media, moved by hand. | Automatic links come later: Tailscale (a private network link) and ADB (a USB cable link to Android). AI generation starts from the workstation, never from the phone. | Nothing leaves the phone in the first release. |
| 00.8 First experiment | Compare a Facebook text post with a carousel. Measure Try MyTake presses per 100 recorded page loads. | Hosting needs separate approval. The v5 interface counts [only source clicks](../02_contract/page-and-placement.md), so counting presses needs a separate review. | Compare only the numbers Facebook shows, with no hosting or new counting. |
| 00.9 MoA and MAB | Defer both until after the first release. MoA is an optional helper that reads results and comments on your own posts. MAB is automatic comparison of post versions. | You add up results by hand for now. | Include them in the first release after their own review. |
| 00.10 Consistency | Independent reads on 28 December 2026 found contradictions, which this revision fixes. Decide whether the scope is consistent enough to approve. | A new contract is written only after Init is approved. | Hold approval and name what still conflicts. |
| License | Apache-2.0 for our code, GPL for the [Blender scripts](blender-STATE_01.md#documented-facts) in their own folder, and CC BY 4.0 for design documents and original art. | The public repository has no license today. Apache-2.0 lets strangers use, change and sell the code, even in closed products, if they keep the notices. GPL allows the same uses, but shared copies must stay open. CC BY 4.0 lets them copy, adapt and sell the work if they give credit. Third-party items keep their own terms. | All rights reserved for art. Strangers would need permission to reuse it, which conflicts with the reusable campaign in approved [00.1](../02_contract/02_decisions/v6-00-1.md). |
| Waitlist wording | Keep the approved invitation. After someone joins, say the suite is still before alpha, as [case B](mytake-walkthrough-r2.md#b--one-campaign-two-facebook-placements) does. | The invitation offers help with rewrites, while the v6 proposal says the waitlist introduces the AIQ suite. | Rewrite the invitation around the suite. That needs a new approval. |
| Graphics tools | [Lobster](lobster-STATE_01.md) for motion, a [C player with ThorVG](c-STATE_01.md) for drawing, a [Rust gate](rust-STATE_01.md) for checking files, [Goose](goose-STATE_01.md) for desktop tools and [Blender](blender-STATE_01.md) for [3D plates](#3d-plates). | If the C player fails on the phone, the browser's Canvas drawer plays the same package. Three.js, for 3D on the phone, waits for a later release. | Start with the Canvas drawer alone. There are fewer parts, but drawing then needs a browser. |
| Own 3D clips and AI clips | Allow them as plates only, through the gate, each with a rights record. Filmed footage stays out. | This changes the [v5 media annex](../02_contract/media.md), which leaves custom footage out of the first release. | Use still pictures only in the first release. |
| Saving cards | On the phone, cards save as ordinary images (PNG). The editable drawing files (SVG) come with the public package. | This changes the [v5 media annex](../02_contract/media.md), which lists both. | Save both on the phone, as the annex says. It adds work and testing. |

Since approval, 28 December 2026: the repository root now has an Apache-2.0 license file.

Full v5 evidence still requires the Android reel and a separately authorized two-link measurement rehearsal with withdrawal. [T01–T18](../02_contract/acceptance.md) remain unrun. Additional proposal checks belong in later review. The revised queue does not start Resolve.
