---
type: build-contract
tool: mytake
revision: 6
decision: revise
---
# AIQ-Lite · MyTake build contract · Revision 6

**Replaced by scope v7; kept for history.** Luisfe [asked for revision](02_decisions/v6-02-contract.md) on 28 December 2026 and then approved [scope v7](../01_init/mytake-scope-v7.md).

**For human review.** Read the [scope check](mytake-scope-check.md) first. This contract states proposed behavior. Nothing has been built or run.

**Annexes, binding together with this file.** [Scene package](mytake-scene-package-v6.md), [campaign and offer](mytake-campaign-and-offer-v6.md), [verification matrix](mytake-acceptance-v6.md) and [work orders](mytake-work-orders-v6.md). Inputs are the approved [blueprint](../01_init/mytake-blueprint-v6.md), [specification](../01_init/mytake-tool-spec-v6.md) and [walkthrough](../01_init/mytake-walkthrough-r2.md).

## What carries over from v5

When v5 and v6 differ, v6 wins. Otherwise the [v5 contract](takemix-contract.md) is reference.

| v5 section | Status |
|---|---|
| [Capture](takemix-contract.md#capture) and `submission.json` | Unchanged and binding |
| [Editing](takemix-contract.md#editing) and `review.json` | Unchanged and binding |
| [Own-AI text exchange](takemix-contract.md#optional-ai-on-the-members-computer) | Unchanged and binding |
| [Compose and approval, `message.txt`](takemix-contract.md#compose-and-approve) | Unchanged and binding |
| [Storage: save, reopen, delete](takemix-contract.md#4-interface-configuration-and-failure-semantics) | Unchanged and binding |
| [Page generator](page-and-placement.md#04c3--page-generator) | Binding, with the [approved walkthrough behavior](#approved-walkthrough-behavior) |
| [Placement](page-and-placement.md#04c4--one-destination-one-placement) and [measurement](page-and-placement.md#04c5--measurement-contract) | Binding for personal and campaign pages. Counted links are not in the first release. They need hosting and counting approval. |
| [Browser checks](../../../_shared/05_test/browser-checks.md) | Unchanged and binding |
| [Runtime](takemix-contract.md#1-runtime-and-toolchain), [responsibility](takemix-contract.md#2-single-responsibility-and-transformation), [edge cases](takemix-contract.md#5-edge-cases-and-constraints) | Changed: sections 1, 2 and 5 below |
| [Media](media.md): SVG export, clips, sound, renderer | Changed: [scene package](mytake-scene-package-v6.md) and section 3. Its other rules, such as margins, contrast and storyboard beats, still apply |
| [Offer copy](access-and-offer.md) | Changed: [campaign and offer](mytake-campaign-and-offer-v6.md) |
| [Work orders](work-orders.md) | Changed: [v6 work orders](mytake-work-orders-v6.md) |
| [Acceptance](acceptance.md) | Changed: [v6 matrix](mytake-acceptance-v6.md) |
| [Reference implementation](takemix-contract.md#6-reference-implementation), [verification](takemix-contract.md#7-verification-and-definition-of-done) | Replaced: sections 6 and 7 below |

## 1. Runtime and toolchain

Each part has one job. All are proposed.

| Part | One job |
|---|---|
| Lobster studio (workstation) | Define motion and write the scene package |
| Blender (workstation) | Render optional 3D background clips and stills |
| C player with ThorVG (phone and workstation) | Draw the package with the author's words and media |
| Rust gate (phone and workstation) | Check files that arrive from outside and write MP4 |
| Browser app | Controls, drafts, review, encoding and sharing |
| FFmpeg and OpenReel (optional, workstation) | Prepare clips and edit longer videos |
| Goose window (optional, workstation) | One review window, last |

WebAssembly (WASM, compiled code that runs in a browser) threads stay off. Resolve pins every version after a dated check of its source. Blender 5.2 LTS (long-term support, version 5.2.6) is proposed. No AI runs on a server. The release holds no secrets. The phone needs no compiler (a tool that turns source code into programs).

## 2. Single responsibility and transformation

Turn one reviewed source into inspectable outputs. Two flows stay separate. A personal story never becomes a campaign by itself.

| Flow | Path | Rule |
|---|---|---|
| Personal | Receive, draft, compose, approve, format, package, hand off, record, observe | The [v5 transitions](takemix-contract.md#2-single-responsibility-and-transformation) apply |
| Campaign | Brief, claim check, four outputs, review of each output | Each output is approved on its own |

Both follow these invalidation rules. A shared edit invalidates the affected unsent outputs. A local destination edit invalidates only that row. A changed claim reopens every unsent output. Published records stay as they are. Previous versions are kept after an edit. A failed render stays editable. After an uncertain handoff, find out what happened before retrying.

## 3. Input and output contract

Personal inputs and outputs follow v5. The campaign adds one brief, `brief.json`. All fields are required. Lengths count Unicode code points (single characters as computers count them).

| Field | Rule |
|---|---|
| `campaign_id` | Stable ID |
| `revision` | Positive whole number |
| `language` | `en` or `es` |
| `claim` | 1 to 240 |
| `claim_evidence` | 1 to 2,400 |
| `audience` | 1 to 240 |
| `cta_label` | 1 to 40. CTA means call to action |
| `cta_url` | The [v5 URL rules](takemix-contract.md#capture) |
| `design_revision` | The named design version used |
| `assets` | IDs that appear in the credits |
| `experiment_question` | 0 to 240 |
| `copy` | `hook` (0 to 120), `post_text` (1 to 2,400), `cards` (exactly three, each `text` 1 to 240 and `alt` 1 to 240), `page_text` (1 to 2,400) |
| `decision` | `pending`, `accepted` or `rejected` |

| Campaign output | Form |
|---|---|
| Post | `post.txt` |
| Carousel | `card-01.png` to `card-03.png`, 1080 by 1350 |
| Landing page | `page/` |
| Video | `video.mp4` with `captions.vtt` and `transcript.txt`, exactly 12 seconds, 1080 by 1920, 30 frames per second, no sound track |

`outputs.json` records for each output its source revision, language, design revision, approved copy and credits. Personal reels run 6 to 30 seconds, 12 by default, without sound, and stay under 50 MiB as in v5. Personal cards save as PNG on the phone. The [scene package annex](mytake-scene-package-v6.md) defines the package and how to [open one on the phone](mytake-scene-package-v6.md#open-a-package-on-the-phone).

The campaign landing page shows the video in a skippable player (the person can skip it) with a readable transcript.

The PNG rule and the SVG refusal cover card files and packages. A personal page may keep the app’s own trusted drawings inside it, as [v5 says](page-and-placement.md#04c3--page-generator). No one can bring in an SVG, and no separate SVG card file is saved on the phone.

### Approved walkthrough behavior

[Walkthrough r2 case A](../01_init/mytake-walkthrough-r2.md#a--one-person-one-phone) binds this behavior.

| Behavior | Tests and orders |
|---|---|
| The person compares two editable drafts. After a changed thought, two fresh drafts appear and the previous manual version can be recovered | T05, order 04c |
| **Save draft** is the only save | T04, order 04b |
| After a deliberate comparison, the person chooses **Use this once** or **Remember for this theme**. A remembered choice is offered on the next matching reel, and the author decides | T08, order 04c2 |
| The page shows the take first, or the reel first and paused if the person chooses that | T09, order 04c3 |
| A friend who starts their own take receives only the source and language | T11a, order 04c |

The selected directions are the source for detail: [02.1 paired drafts](02_decisions/02-01.md), [02.2 back after an edit](02_decisions/02-02.md), [02.3 draft saving](02_decisions/02-03.md), [02.4 style memory](02_decisions/02-04.md) and [02.5 when to suggest a style](02_decisions/02-05.md).

## 4. Interface, configuration and failure semantics

The phone has visible controls only. The workstation commands below are proposed names.

| Command | Does |
|---|---|
| `mytake-studio build scenes/<name> --out <folder>` | Writes a package folder from `scene.lobster`, following the approved description `scene.md` |
| `mytake-gate pack <folder> --out <name>.mytake.zip` | Checks the folder and makes the package file |
| `mytake-gate check <file>` | Checks a package |
| `mytake-gate clip <file>` | Checks a prepared clip |

No command uses the network, overwrites an existing output or needs a secret. Exit code 0 means done, 1 means refused or failed, and 2 means wrong usage. A refusal names the file and the reason.

| Failure | What the person sees |
|---|---|
| Broken package | The file and reason. The draft stays, and the last good package is offered if there is one |
| Unsupported encoder | The reel is reported incomplete, with an editable storyboard |
| Video decode failure | The poster still, with a note that the clip could not play |
| Missing browser capability | What is missing, the draft kept and a simpler format offered |
| Stale workstation return | Refused as out of date. The newer draft stays |
| Unclear rights | The asset is named and the affected outputs are held. A cleared substitute is offered |

Storage, install, share and publishing failures follow [v5](takemix-contract.md#4-interface-configuration-and-failure-semantics).

## 5. Edge cases and constraints

- **Privacy.** Only selected words, one instruction and approved media may leave the phone, by hand. Draft history and style memory never leave it.
- **Accessibility.** Keep keyboard control, visible focus, both languages at narrow width and zoom, text alternatives, captions, transcript, reduced motion and no autoplay.
- **Rights.** Every included asset has a credit entry. Unclear terms hold the output. Third-party items keep their own terms.
- **Community contributions.** Lobster and Blender files are programs. A reviewer reads them first and runs them only isolated and without network. Contributed scenes need a credits file, pass the gate and follow the folder licenses.
- **MoA and MAB.** Nothing is built and no screen offers them. The MoA steps in walkthrough r2 apply only after a later review.
- **v5 cases** on private groups, attachment order and separate counting meanings [still apply](takemix-contract.md#5-edge-cases-and-constraints).

## 6. Reference implementation

There is no implementation. This is the proposed folder map under `D/04_execute/mytake/`, where `D` is the [MyTake dossier](../CONTEXT.md).

| Folder | Holds | License |
|---|---|---|
| `web/` | Browser app | Apache-2.0 |
| `studio/`, `player/`, `gate/` | Lobster studio, C player, Rust gate | Apache-2.0 |
| `blender/` | Blender scripts | GPL-3.0-or-later |
| `scenes/<name>/` | One scene each | Per its credits |
| `design/`, `art/` | Design documents and original art | CC BY 4.0 |
| `help/en/`, `help/es/`, `tests/` | Guides and tests | Apache-2.0 |
| `tools/review-window/` | Optional Goose window | Apache-2.0 |

Third-party items keep their own terms. Check provenance and reuse rights before importing anything.

## 7. Verification and definition of done

Done means every test in the [matrix](mytake-acceptance-v6.md) has an independent result or a named exclusion. No file, check or merge approves anything by itself.

| Human check | Case |
|---|---|
| Allowed | A package is accepted and plays on the phone (T31) |
| Refusal | A corrupted package is refused and the draft stays intact (T19) |

If P4 fails, package import is dropped. The refusal case then becomes T03: an oversized or unsafe paste is refused and the saved draft stays intact. The allowed case then becomes a bundled scene played offline on the phone and exported as a silent reel. T31 is then a named exclusion.

A release recommendation does not authorize publication.
