---
type: contract-annex
revision: 6
decision: pending
---
# Scene package, player and proofs

**History, for later.** The revision 6 scene package is not in the current build; the [build contract](mytake-contract-long-2026-12-28.md) wins.

[Contract](mytake-contract-v6.md) · [Work orders](mytake-work-orders-v6.md) · [Matrix](mytake-acceptance-v6.md)

Everything here is proposed and untested.

## Package file

A package is a ZIP file with the extension `.mytake.zip`. Entries are stored without compression, with fixed timestamps and sorted names, so identical input gives identical bytes.

| Entry | Holds |
|---|---|
| `manifest.json` | `format` (1), `scene_id`, `files` (each with name, bytes and sha256) |
| `scene.json` | The drawing and motion data |
| `credits.json` | One entry per asset |
| `media/` | Stills and clips |

The `files` list names every entry except `manifest.json` itself. That is the one unlisted entry allowed.

The studio writes the folder, including the manifest. The gate checks it and makes the ZIP. The package fingerprint is the SHA-256 (a short code computed from content) of the `manifest.json` bytes. It is displayed and never stored inside. It detects changes. It does not prove who made the package.

All JSON is UTF-8 with sorted keys, no extra whitespace, numbers rounded to at most 4 decimals and no build time. Examples below are spaced for reading.

## scene.json

| Field | Rule |
|---|---|
| `format` | 1 |
| `scene_id` | 1 to 64 of a to z, 0 to 9 and hyphen |
| `design_revision` | Named design version |
| `width`, `height`, `fps` | 1080, 1920, 30 |
| `frames` | 180 to 900, default 360 |
| `palettes` | Named colors |
| `default_palette` | The name of one palette, used until the person picks another |
| `shapes` | Paths made of move, line, curve and close. Palette color names only |
| `tracks` | One sampled number per frame, so the length equals `frames`. Names a target shape or slot and a property: x, y, scale, rotation, opacity or path progress |
| `text_slots` | ID, bounds, type role, max lines, minimum size, language samples, `fills` (`hook`, `take`, `cta` or `credit`), and `show_from` and `show_to` (first and last shown frame, counted from 0 to `frames` minus 1) |
| `media_slots` | ID, bounds, fallback shape group, `when_short` (hold or loop, default hold), `source` and `poster` (names in `media/`, or null). A clip needs both |
| `reading_order` | Order for reading aloud |
| `reduced_motion` | Replacement tracks. A clip slot shows its poster, a still shows itself and an empty slot shows its fallback shapes |

`show_from` and `show_to` are both shown frames, counted from 0 to `frames` minus 1. For personal takes, `credit` is filled by the reviewed source label plus the opinion label, as in the v5 [page](page-and-placement.md#04c3--page-generator) and [media](media.md) rules. For campaigns, it is filled by the public credit line from `credits.json`.

Every package must have at least one `take` slot and one `credit` slot. The credit slot is visible in every frame. The gate refuses a package without them.

In a campaign, `copy.hook` fills `hook`, `claim` fills `take` and `cta_label` fills `cta`. The design revision names the type roles.

Caption cues and the transcript come from the words in the text slots and their `show_from` and `show_to` frames. A new cue starts whenever a text slot appears or disappears. Each cue holds the visible words in reading order, without the credit. Cues never overlap. The credit goes at the end of the transcript.

Unknown fields are refused. A package holds no code, formulas, remote references, SVG or fonts. Fonts are cleared local fonts shipped with the app and chosen by role.

This example is **shortened**. Each track shows 3 numbers, but a real package with `frames` 360 needs 360.

```json
{
  "default_palette": "warm",
  "design_revision": "library-1",
  "format": 1,
  "fps": 30,
  "frames": 360,
  "height": 1920,
  "media_slots": [{"bounds": [0, 0, 1080, 1920], "fallback": "paper", "id": "plate", "poster": null, "source": null, "when_short": "hold"}],
  "palettes": {"warm": {"ground": "#282828", "ink": "#ebdbb2"}},
  "reading_order": ["question", "answer", "source"],
  "reduced_motion": [{"property": "rotation", "target": "hand", "values": [90, 90, 90]}],
  "scene_id": "library-clock",
  "shapes": [
    {"color": "ink", "group": "clock", "id": "hand", "path": [["move", 540, 700], ["line", 540, 500], ["close"]]},
    {"color": "ground", "group": "paper", "id": "sheet", "path": [["move", 0, 0], ["line", 1080, 0], ["line", 1080, 1920], ["close"]]}
  ],
  "text_slots": [
    {"bounds": [96, 1200, 888, 400], "fills": "hook", "id": "question", "max_lines": 4, "min_size": 40, "role": "headline", "samples": {"en": "Who would come with me?", "es": "¿Quién vendría conmigo?"}, "show_from": 90, "show_to": 359},
    {"bounds": [96, 1620, 888, 160], "fills": "take", "id": "answer", "max_lines": 3, "min_size": 36, "role": "body", "samples": {"en": "I would bring a book.", "es": "Yo llevaría un libro."}, "show_from": 180, "show_to": 359},
    {"bounds": [96, 1800, 888, 80], "fills": "credit", "id": "source", "max_lines": 2, "min_size": 24, "role": "credit", "samples": {"en": "Library clock shapes, CC-BY-4.0", "es": "Formas del reloj, CC-BY-4.0"}, "show_from": 0, "show_to": 359}
  ],
  "tracks": [{"property": "rotation", "target": "hand", "values": [0, 1, 2]}],
  "width": 1080
}
```

## Limits

| Item | Maximum |
|---|---|
| Package | 30 MiB (a MiB is 1,048,576 bytes) |
| Files | 24 |
| `scene.json` | 4 MiB |
| `credits.json` | 256 KiB |
| Tracks, shapes | 256, 500. The track limit counts reduced-motion tracks too |
| Text slots, media slots | 12, 4, with at most one video clip |
| Still picture | PNG or JPEG, 5 MiB and 16 megapixels, metadata removed |
| Clip | MP4 with H.264, no audio track, 12 seconds, 1080 by 1920, 30 fps, 20 MB (20,000,000 bytes), always with a poster still |

Smaller clips and lower frame rates are allowed. The gate refuses a compressed or encrypted entry, a duplicate name, an absolute path, `..`, a link, a name not in the manifest (apart from `manifest.json` itself), a size or hash mismatch, a declared size over its limit, a file that is not a readable ZIP, a missing or unreadable `manifest.json`, `scene.json` or `credits.json`, a listed file that is missing and a corrupt picture or clip. It checks sizes before reserving memory. A person's own SVG and any SVG inside a package are refused. Words fit by wrapping and then shrinking to the minimum size. Overflow is shown and blocks export. Text is never cut.

## credits.json

| Field | Rule |
|---|---|
| `asset`, `title`, `creator`, `source`, `license` | What it is and its terms |
| `kind` | lobster, blender, ai, illustration or photo |
| `rights_checked_by`, `rights_checked_on` | A role or public name, and a date |
| `ai` | null, or tool, model_id, date, prompt, input_images with rights, terms_url, cost, human_edits, reviewer and label exactly "AI-generated" |
| `blender` | null, or version, script_revision, models, textures and fonts |

Filmed footage is not an allowed kind. The gate can only check the declaration. A person checks that it is true. Public credits never carry private contact details. This example entry is fictional.

```json
{
  "ai": null,
  "asset": "clock-shapes",
  "blender": null,
  "creator": "AIQ-Lite maintainer",
  "kind": "lobster",
  "license": "CC-BY-4.0",
  "rights_checked_by": "maintainer",
  "rights_checked_on": "2026-12-28",
  "source": "scenes/library-clock",
  "title": "Library clock shapes"
}
```

AI material is never words, logos, source credit, claims, real faces or news evidence. There is no automatic retry and no provider switch. Each paid run needs approval with a spending cap.

Luisfe approves paid runs for our campaigns, and each operator approves their own.

Promise adopters no exclusive rights on raw AI output.

The public credit line is `title`, `creator` and `license` joined with commas, plus "AI-generated" when `ai` is not null.

## SVG card files

The public repository also holds SVG card files beside each scene. The studio (order 04h) exports them from the scene. T18 checks that they exist, contain no script or remote reference and match the credits. A package never contains them.

## Open a package on the phone

- The person picks a file with a visible control.
- The gate checks the file before anything is stored.
- An accepted package is kept locally and works offline.
- The person’s words fill the text slots named by `fills`.
- The person may change words, palette and media. Changing motion or beat lengths needs Lobster.
- The reel length in seconds is `frames` divided by 30. A different length means a different package.
- The last package that passed is kept. It is replaced only when a new one passes.
- Bundled scenes come with the app.

## Prepare and show clips

On the workstation, FFmpeg resizes a clip, removes its sound, re-encodes it and saves the poster still. Then `mytake-gate clip` checks the result.

To show a clip, the player gets one still picture for each frame. On the phone, the browser’s `VideoDecoder` (its built-in video decoder) provides it. On the workstation, FFmpeg does. The C player decodes no video.

## Player and reel output

The player draws frame n of a package with the words and media. It draws words, credit and brand shapes over background plates. A Canvas 2D fallback (the browser's own drawing surface) reads the same package. For a reel, MP4 is preferred, made through WebCodecs (the browser's video encoder) and the gate. Otherwise the browser recorder may give WebM. State which one was made. With no encoder, report the reel incomplete and offer an editable storyboard.

## Proofs

Run order: P1, P4, P2, P3, P5. P6 can run any time after P2 and P4. Each run needs separate approval. None has been run.

| Proof | What is done | Pass condition | If it fails |
|---|---|---|---|
| P1 | Lobster samples one clock scene and writes a package | No manual steps. The same input gives the same fingerprint | Try the same scene in Goose, then Python. The format does not change |
| P4 | Feed the gate everything it must refuse, natively and in WASM | Every case is refused | No package import, clips or own photos. The app ships bundled scenes and original art and uses the browser recorder |
| P2 | Draw frames 0, 180 and 359 natively and in WASM | For each frame, average color difference at most 2 of 255, and at most 0.5 percent of pixels differ by more than 16 | Canvas 2D fallback on the same package |
| P3 | One real Android phone plays a scene with long accented Spanish text and one video plate made from Lobster frames | Text fits, plays offline, exports a 1080 by 1920, 12-second MP4 and plays it back. Targets: download under 1.5 MB compressed, export under 60 seconds | Canvas 2D fallback on the same package |
| P5 | A stranger rebuilds from public files on a clean workstation, then adapts for a different fictional business | Both succeed with public files only | Hold the public claim that others can rebuild the campaign |
| P6 | Blender renders a 4-second, 1080 by 1920 clock clip from the public scene file, with no window, twice, on the same machine type and Blender version | Same look both times. The gate accepts the clip and the player draws words over it. It also fails if it is too slow, against a time target set at Resolve | Use the Lobster scene without 3D. Free phone formats are not blocked |

The exact phone is named at Resolve. P6 runs on a local machine by default. A rented graphics processor needs approval with a spending cap.
