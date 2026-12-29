---
type: contract-annex
revision: 5
---
# From approved words to a card or reel

**History.** Revision 5, replaced by scope v7 and the [build contract](mytake-contract-long-2026-12-28.md). Do not build from it.

[Parent contract](takemix-contract.md) · [Example script](../01_init/walkthrough.md) · [Assignments](work-orders.md)

**Simple release.** Use the same approved words for each selected template. Offer a style, an original illustration or a user-supplied image, preview and export. Render the three scenes automatically from that template. Keep timeline editing, per-scene controls, custom layouts and manual clip trimming for later. The storyboard is a review artifact.

## 04c1 · Illustration and carousel

**Input** — Accepted story revision, selected language, hook, take, CTA, source credit and theme. Choose original geometric SVG or one owned or licensed PNG or JPEG. A linked story supplies no media rights. Optional image search produces a review list only. Record creator, source, license or permission, allowed edits, attribution and decision. Without a clear grant, use the original illustration. No external image service or model by default.

1. Build one poster or exactly three 1080 × 1350 frames. Frame 1 asks the hook with an illustration, frame 2 grounds the personal take, frame 3 offers the chosen question or a source invitation. Show credit, an opinion label and sequence where appropriate. No invented CTA. If the copy is too long, highlight the specific overflow and ask for an approved short line.
2. Compare warm Gruvbox Dark and cyan/magenta cyberpunk with identical copy. Use a local mono face for short labels, a system sans face for prose, and only licensed embedded assets. Keep critical copy inside a proposed 72 px frame margin. Use contrast of at least 4.5 to 1 for normal text. Inspect accents, wrapping, crop and reading order at phone size.
3. Restrict input photos to 5 MiB and 16 megapixels. Validate decoded type, orient, strip location metadata and reject corrupt or excessive images. Build SVG from trusted templates with escaped text and local shapes. Reject scripts, arbitrary SVG input, remote references and active content.
4. Preserve editable layout instructions. Select a theme, write an optional reason and alt text per frame. Export `card-01.svg` and `card-01.png`, then `02` and `03` for a carousel. List order, file type, dimensions, bytes, credit, alt text and content fingerprint in `media.md`. If the receiving app cannot carry alt text, provide a reviewed plain-text description for manual inclusion.

**Human check** — Read a downscaled frame without zooming. Compare the caption and source to every frame. Approve the selected order and rights. Keep rejected variants out of exports.

## 04c2 · Recreate the story as a reel

**Input** — The same approved words, selected style and cleared artwork. A feed reel may inspire pacing. Create an original sequence. Leave custom footage and third-party downloads outside the first release.

| Edit | Decision and derived file |
|---|---|
| Write | Create `storyboard.md` with the 0–3, 3–9 and 9–12 second default from the example. Each beat names copy, image or shot, motion, duration, audio and credit |
| Reframe | Recompose for 1080 × 1920, 9:16. Keep the face of the clock, captions and CTA inside the device preview's safe area. Render the original SVG shapes at the new size. Never stretch a portrait card |
| Fit | Apply the template’s timing and framing automatically. If copy overflows, return to the take for an approved change. Never truncate a sentence or stretch a card |
| Caption | Generate UTF-8 `captions.vtt` and `transcript.txt` from approved lines. Check non-overlap, final cue, accents and silent comprehension. No capture, music or voice without specific consent and rights |
| Export | A supported phone encoder emits `reel.webm` or `reel.mp4` with accurate MIME. Target 30 fps, 6–30 seconds, ≤ 50 MiB. Stop with an editable package on unavailable codec, memory pressure, duration or size failure |
| Verify | Decode the result. Check dimensions, duration within one frame of the plan, audio sync when present, first/middle/last frames, legibility and source. Record the probe and selection in `media.md` |

An optional workstation check may use FFmpeg and ffprobe on a reviewed local export. Keep the original, use a fresh output path and never upload automatically. An unavailable encoder yields a clearly labeled storyboard package. It cannot satisfy the rendered reel test. At least one supported Android release route must produce and play a real export. A workstation proof alone leaves T08 open.

**Human check** — Play the complete reel muted, then with sound if present. Check that changing a beat invalidates the previous export and share decision. Approve this file independently of the carousel.
