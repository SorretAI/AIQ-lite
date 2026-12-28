# Blender | STATE_01

Stage: Init, checked 2026-12-28

Status: approved at Init on 28 December 2026 as the proposed 3D studio, workstation only

Nothing was built, run, called or paid for. Init is approved. Each test still needs separate approval.

## Role

Blender renders [3D plates](mytake-tool-spec-v6.md#3d-plates) from an editable scene file, driven by Python scripts.

## Must not

- Be needed for the five free phone formats or run in the phone app.
- Render words, source credit or brand shapes into a plate.
- Use an item whose terms are unclear.

## Documented facts

Read in documentation on 2026-12-28.

- Blender 5.3 was released on 10 November 2026 ([secondary source](https://www.linuxjournal.com/content/blender-53-released-vulkan-rendering-enabled-default)).
- The [license FAQ](https://www.blender.org/support/faq/) says renders and `.blend` files (Blender's project files) belong to their maker.
- The same FAQ says published scripts that use Blender's Python API (its programming interface) must be GPL. External code that only writes data Blender reads is exempt.

## Version and render plan (proposed)

- Pin Blender 5.2 LTS (long-term support), 5.2.6, on every machine instead of the newest release. It is [supported to July 2028](https://www.blendernation.com/2026/12/19/blender-5-2-6-lts-and-4-5-18-lts-released/).
- Build and preview locally at low quality. Render final shots on a rented or free GPU with the same script and version.
- A paid pod needs approval with a spending cap first.
- Kaggle's P100 ended on 15 September 2026 ([announcement](https://www.kaggle.com/discussions/product-announcements/735239), title only read).

## Not verified

- The headless (no window) command line.
- Render times.
- Luisfe's GPU (graphics processor).
- Nothing was built.

## Open questions

- Do we accept the proposed 5.2.6 pin?
- Clips follow the [video plate rules](mytake-tool-spec-v6.md#video-plates) and the [gate limits](mytake-tool-spec-v6.md#what-the-gate-accepts). Both are proposed, untested.

## First proof

[P6](mytake-tool-spec-v6.md#proofs-before-the-renderer-is-accepted), which also names what happens if it fails.

## Next action

Ask for separate approval to run P6.
