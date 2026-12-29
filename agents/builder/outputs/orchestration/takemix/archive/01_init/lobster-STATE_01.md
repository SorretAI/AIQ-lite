# Lobster | STATE_01

Stage: Init, checked 2026-12-28

Status: approved at Init on 28 December 2026 as the proposed studio language

Nothing was built, run, called or paid for. Init is approved. Each test still needs separate approval.

## Role

Lobster is the studio on the workstation for hand-edited motion, text and effects. It owns geometry, time, easing, interpolation and procedural art. It writes the [scene package](mytake-tool-spec-v6.md#scene-package).

## Must not

- Be needed in the phone app.
- Put executable code or formulas into a package.

## Documented facts

Read in documentation on 2026-12-28.

- [Lobster](https://github.com/aardappel/lobster) is by Wouter van Oortmerssen and is Apache-2.0.
- [Release v2026.8](https://github.com/aardappel/lobster/releases/tag/v2026.8) is dated 22 September. The year is inferred.
- It [runs with a JIT](https://aardappel.github.io/lobster/command_line_usage.html) (compiles while running) or writes C++ output.
- Its [engine](https://aardappel.github.io/lobster/engine.html) has OpenGL, SDL, FreeType, 2D primitives, text and GLSL shaders.
- The [web route (C++ output and Emscripten) and Android](https://aardappel.github.io/lobster/implementation.html) are listed as least mature. We need no web route, because the package is data.
- For 3D, the [engine](https://aardappel.github.io/lobster/engine.html) documents a camera, lights and GLSL shaders (small programs that run on the graphics processor).
- [Voxile](https://news.ycombinator.com/item?id=47239042), a ray-traced game built from small cubes by the same author, was made with it.
- The author calls it ["pleasant to use first, fast second"](https://news.ycombinator.com/item?id=50224100).

## Not verified

- Headless rendering, meaning drawing with no window.
- 3D model loading, realistic materials and shadows. All unknown. [Blender](blender-STATE_01.md) covers 3D.
- Frame export.
- Live reload.
- The date of the last commit.

## Open questions

- Which Lobster version do we pin?
- Can it run a scene and write a package without manual steps?

## First proof

[P1](mytake-tool-spec-v6.md#proofs-before-the-renderer-is-accepted), which also names what happens if it fails.

## Next action

Ask for separate approval to run P1.
