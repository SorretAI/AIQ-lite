# AI generation aid | STATE_01

Stage: Init, checked 2026-12-28

Status: proposed, workstation only

Nothing was built, run, called or paid for. No item here is approved.

## Role

AI images and video help with reference frames, textures, plates, storyboard ideas and short background clips.

## Must not

Follow the [limits and provenance record](mytake-tool-spec-v6.md#ai-generation-aid). Do not repeat a paid run automatically. Python stays out of the phone app.

Python is the glue on the workstation between AI image and video tools and Blender, a 3D graphics program.

## Documented facts

Prices and terms as documented on 2026-12-28. Recheck before spending.

| Candidate | Documented | Link |
|---|---|---|
| Hosted images: Cloudflare Workers AI `@cf/black-forest-labs/flux-2-klein-4b` | $0.001146 per megapixel, within a free daily allowance | [Pricing](https://developers.cloudflare.com/workers-ai/platform/pricing/) |
| Local images: Z-Image-Turbo or FLUX.2 klein 4B | Apache-2.0 weights | [Z-Image-Turbo](https://huggingface.co/Tongyi-MAI/Z-Image-Turbo) |
| Hosted video: Gemini Omni 1.1 Flash through the Runway API | $0.10 per second at 720p, $0.034 at 360p, 3 to 10 seconds, 9:16, first and last frame | [API](https://dev.runway.com/learn/gemini-omni-flash-1-1-api) |
| Local video: Wan 2.2 TI2V-5B | Apache-2.0, about 5 seconds at 704 by 1280, 24 GB of video memory, or 8 GB with offload in ComfyUI | [Model](https://huggingface.co/Wan-AI/Wan2.2-TI2V-5B), [ComfyUI](https://docs.comfy.org/tutorials/video/wan/wan2_2) |

- Avoid: [HunyuanVideo](https://huggingface.co/tencent/HunyuanVideo-1.5/blob/main/LICENSE) (bars use of outputs in the EU, UK and South Korea), [Kling direct](https://kling.ai/docs/user-policy) (written permission for commercial distribution) and Sora and Veo 3.1 preview ([ended or ending](https://ai.google.dev/gemini-api/docs/deprecations)).
- FLUX.2 klein 9B weights are [non-commercial](https://huggingface.co/black-forest-labs/FLUX.2-klein-base-9B/blob/main/LICENSE.md). Do not recommend them to adopters.
- The [US Copyright Office](https://www.copyright.gov/newsnet/2025/1060.html) says purely AI-generated material is not copyrightable.
- Example for 10 stills and four 4-second clips: about $0.56 as a 360p draft. About $1.75 at 720p with 9B stills. Terms for hosted 9B output still need checking. With 4B stills instead: ten stills about $0.01 plus 16 seconds at 720p $1.60, about $1.61. All exclude retakes, top-ups and tax.

## Not verified

- Nothing was called or tested.
- Watermark behavior of the hosted video model.
- Existing Image-AXI needs restoring and retesting. An earlier report of its own records success with the hosted image model.

## Open questions

- Hosted, local or neither for the first campaign?
- What spending cap would Luisfe set?

## First proof

One plate with a full provenance record and a matching route without AI, as in [case D](mytake-walkthrough-r2.md#d--make-the-clock-scene). A paid run needs approval first.

## Next action

Wait for the Init decision. Recheck prices and terms before asking for any spend.
