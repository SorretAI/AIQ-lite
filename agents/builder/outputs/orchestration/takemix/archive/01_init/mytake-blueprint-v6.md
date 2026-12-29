---
type: blueprint
tool: mytake
revision: 6
status: approved
approved: 2026-12-28
---
# AIQ-Lite by Luisfe · MyTake

**Replaced by scope v7; kept for history.** See [scope v7](mytake-scope-v7.md).

**Keep the source. Add your take. Share it your way.**

[Review desk](../../CONTEXT.md) · [Tool specification](mytake-tool-spec-v6.md) · [Paper walkthrough](mytake-walkthrough-r2.md) · [Approved scope v5](01_pipeline/00-scope.md) · [Stage checkpoint](STATE_01.md)

## What we give away

Make as much of AIQ-Lite as possible useful to someone working independently. If a person can make a post, adapt the design, run a campaign and learn from it on their own, the product has succeeded. Offer help where they want it. Keep the instructions that would let them do it themselves public.

We also want a community around striking 3D graphics. Contributors can add scenes, Blender models (Blender is a free 3D graphics program), translations or fixes without knowing every language.

**AIQ-Lite** is the free public workspace. **MyTake** gives people a first useful result and gives us a way to test how people discover and use Lite. **AIQ** is the wider suite under development, still before alpha. A free waitlist lets people express interest and discover the direction of the work. It grants no software access, release date, priority or paid entitlement.

This design was approved on 28 December 2026. There is no MyTake download, live waitlist, connected account or checkout. The approved text is at commit `2e25a986`.

## The first minute on Android

A neighbor sends two links. Pick the library article, add “I'd go more often if it stayed open after work,” and choose a question for the group. Review the exact message, copy it or open the share chooser. Finish sending in the destination. Paste works when incoming sharing is unavailable. Save deliberately to reopen later.

Keep all five formats free on a supported phone from one reviewed take.

| Format | What the author gets |
|---|---|
| Message | Their own words and the original link |
| Card | One credited image with a readable text alternative |
| Carousel | Three ordered frames with a hook, take and invitation |
| Vertical reel | A playable captioned export, 12 seconds by default |
| Personal landing page | A readable local page, with hosting and counting separately optional |

The author can decline installation, signup, AI, workstation access, hosting, measurement and every offer. Public English and Spanish help includes a written recovery path, even before someone finishes the first take. An unsupported encoder must say what failed. A storyboard cannot satisfy the phone reel requirement.

## One design language, two publishing contexts

**Personal story.** A person controls the source, opinion, media, audience and destination. A friend can read the original or start another take with only the source and language. Keep sales copy, enrollment, audience labels and tracking history out of the message and page.

**Commercial campaign.** Start from a separate brief with an approved promise, evidence, audience, visual direction and call to action. Produce a Facebook post, carousel, landing page and video sales letter (VSL) from the same revision. Recompose for each format. A revised claim reopens every affected unsent output. Each publication still needs its own decision.

Share the design rules and production tools. Never silently convert a personal story into a campaign. Campaign examples use fictional material. The project and membership experience stays separate from both kinds of published page.

| Proposed public self-service | Remains under its operator's control |
|---|---|
| ICM instructions, design Markdown, templates, examples and troubleshooting | Personal drafts, customer material, production data and account access |
| Reusable rendering recipes and a campaign example people can adapt on their own workstation | Live hosting, provider spending, publishing and billing decisions |
| Guidance for connecting one's own tools and interpreting aggregate results | Private deployments, support sessions and the unfinished AIQ suite |

Separate the cost of a third-party service from the availability of the instructions. Keep a manual route. Defer any Premium feature list or pricing. Demonstrate the workstation's value by showing the same shapes and typography become a motion sequence, then letting someone reproduce the example. See [how we make our graphics](#how-we-make-our-graphics).

## How we make our graphics

We draw our own shapes, type, motion and 3D scenes. AI image and video models may help, but they are not the maker.

- **The studio.** Lobster is a programming language with 2D drawing and text built in. It runs on a workstation, meaning a desktop or laptop computer. We use it to hand-edit motion, text and effects.
- **The 3D studio.** Blender runs on the workstation. Scripts in the Python language read a scene file you can edit and render (compute the final pixels of) images and short clips. The phone needs no 3D engine. See [3D plates](mytake-tool-spec-v6.md#3d-plates).
- **Desktop tools.** Goose, another programming language, is for native workstation programs such as a review window, and for optional heavy procedural work (art computed by code).
- **The scene package.** Lobster saves the result as a scene package. This is a data file that lists the shapes and their positions 30 times a second. It has marked places for your words and pictures. It contains no program code.
- **The player.** A small program written in the C language reads the package and draws it with ThorVG, an open-source drawing library. It runs on the phone and on the workstation.
- **The gate.** A program written in the Rust language checks every file that arrives from outside, on the phone and on the workstation. It also wraps encoded video frames into an MP4 file. It draws nothing.
- **The browser.** It shows the controls, keeps drafts, lets you review, encodes the video and opens sharing. MP4 is preferred, and its recorder may produce WebM instead.

```text
WORKSTATION                             PHONE OR WORKSTATION
Lobster studio --> scene package ---+
scene file --> Blender --> 3D plate +
optional AI plate ------------------+--> Rust gate --> C player + ThorVG --> review
your pictures and media ------------+                        ^
your words, credit, brand shapes ----------------------------+

Goose desktop tools: workstation only, exchange files.  Three.js on the phone: later.
```

A plate is a background picture or clip that sits behind the drawing. It is made on a workstation, by Blender, an AI model or other means, and fills a media slot. The studio may use an AI image only as a visual reference. AI never makes words, logos, source credit or claims, never shows the face of a real person and is never evidence about a news story. Our player always draws words, source credit and brand shapes over the plate. The five free phone formats use no AI, and every campaign output also has a route without AI.

Without installing Lobster you can use the published packages and change the words, colors and media. Changing the motion or rebuilding a package needs Lobster on your own workstation. Published 3D plates work on the phone, and the five free phone formats never require Blender. The recipe is to be public. The phone never needs a compiler.

None of this has been built or run. If the C player fails its phone test, a simpler browser drawing layer would play the same packages. The [tool specification](mytake-tool-spec-v6.md#proofs-before-the-renderer-is-accepted) names the tests.

For comparison, film and game studios commonly pair C++ engines with Python scripting ([VFX Reference Platform](https://vfxplatform.com/), [OpenUSD](https://openusd.org/dev/usdfaq.html)).

## How people discover AIQ-Lite

Begin with a Facebook post and a carousel that make the same promise. Both lead to a dedicated campaign page with a short procedural demonstration, readable copy and a way to try MyTake. Keep the video skippable. Expand to other platforms after learning from the first comparison.

A reviewed save, copy, export or observed handoff is useful on its own. After that result, offer the free waitlist once, separately from installation. A canceled chooser alone never qualifies. A person who stays independent keeps all five formats and the public guides.

After a deliberate join, explain that the full suite is still being built. The proposed **$1 for seven days** covers hands-on setup and automation help. Decline it and no extra offer appears. Accept it and show individually optional extras immediately. Skip all to retain the $1 total. Payment confirmation is a separate decision. Terms, support capacity, dates and refunds remain open. There is no automatic renewal.

## Who owns the work

[Master](../../../../../../../aiq/master/CONTEXT.md) coordinates one reviewed handoff at a time. In Cloud, Fetcher and Auditor separate sources, claims and unknowns. In Workbench, WOSteward prepares copy, designs and media. In Guild, Engamemer prepares each destination and records the observed outcome. AIDoc checks provenance. Wellness remains outside ordinary publishing.

The proposed optional MoA agent observes authorized results. MAB compares variants and proposes the next experiment through Master. A person decides what changes and what gets sent. [Builder](../../../../../CONTEXT.md) retains its seven delivery stages.

## What a reviewer should be able to show

Follow the [four paper cases](mytake-walkthrough-r2.md). Finish a free story with everything optional declined, derive a campaign from one brief, lose workstation access without losing the phone draft, then make one scene with our own graphics. Identify where evidence ends and a business assumption begins. Review one [queue item](01_pipeline/README.md) at a time.
