# AI generation aid | STATE_01

Stage: Init, checked 2026-12-28

Status: approved at Init on 28 December 2026, workstation only, untested

Nothing was built, run, called or paid for. Init is approved. Each test still needs separate approval.

## Role

AI images and video help with reference frames, textures, plates, storyboard ideas and short background clips.

## Must not

Follow the [limits and provenance record](mytake-tool-spec-v6.md#ai-generation-aid). Do not repeat a paid run automatically. Python stays out of the phone app.

Python is the glue on the workstation between AI image and video tools and Blender, a 3D graphics program.

A video clip follows the [video plate rules](mytake-tool-spec-v6.md#video-plates) and the [gate limits](mytake-tool-spec-v6.md#what-the-gate-accepts). Both are proposed, untested.

## Documented facts

Prices and terms as documented on 2026-12-28. Recheck before spending.

| Candidate | Documented | Link |
|---|---|---|
| Hosted images: Cloudflare Workers AI `@cf/black-forest-labs/flux-2-klein-4b` | $0.001146 per megapixel, within a free daily allowance | [Pricing](https://developers.cloudflare.com/workers-ai/platform/pricing/) |
| Local images: Z-Image-Turbo or FLUX.2 klein 4B | Apache-2.0 weights | [Z-Image-Turbo](https://huggingface.co/Tongyi-MAI/Z-Image-Turbo), [FLUX.2 klein 4B license](https://huggingface.co/black-forest-labs/FLUX.2-klein-base-4B) |
| Hosted video: Gemini Omni 1.1 Flash through the Runway API | $0.10 per second at 720p, $0.034 at 360p, 3 to 10 seconds, 9:16, first and last frame | [API](https://dev.runway.com/learn/gemini-omni-flash-1-1-api) |
| Local video: Wan 2.2 TI2V-5B | Apache-2.0, about 5 seconds at 704 by 1280, 24 GB of video memory, or 8 GB with offload in ComfyUI | [Model](https://huggingface.co/Wan-AI/Wan2.2-TI2V-5B), [ComfyUI](https://docs.comfy.org/tutorials/video/wan/wan2_2) |

- Avoid: [HunyuanVideo](https://huggingface.co/tencent/HunyuanVideo-1.5/blob/main/LICENSE) (bars use of outputs in the EU, UK and South Korea), [Kling direct](https://kling.ai/docs/user-policy) (written permission for commercial distribution), Sora ([ended](https://en.wikipedia.org/wiki/Sora_%28text-to-video_model%29), secondary source) and Veo 3.1 preview ([ending](https://ai.google.dev/gemini-api/docs/deprecations)).
- FLUX.2 klein 9B weights are [non-commercial](https://huggingface.co/black-forest-labs/FLUX.2-klein-base-9B/blob/main/LICENSE.md). Do not recommend them to adopters.
- The [US Copyright Office](https://www.copyright.gov/newsnet/2025/1060.html) says purely AI-generated material is not copyrightable.
- Example for ten FLUX.2 klein 4B stills (about $0.01) plus 16 seconds of video: about $0.55 at 360p or $1.61 at 720p, before retakes, top-ups and tax.

## Not verified

- Nothing was called or tested.
- Watermark behavior of the hosted video model.
- We have not tested our existing image and search helpers, which need restoring and retesting.

## Open questions

- Hosted, local or neither for the first campaign?
- What spending cap would Luisfe set?

## First proof

One plate with a full provenance record and a matching route without AI, as in [case D](mytake-walkthrough-r2.md#d--make-the-clock-scene). A paid run needs approval first.

## Next action

Recheck prices and terms before asking for any spend.
