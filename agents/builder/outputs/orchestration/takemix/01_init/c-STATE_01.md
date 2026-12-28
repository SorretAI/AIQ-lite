# C player | STATE_01

Stage: Init, checked 2026-12-28

Status: approved at Init on 28 December 2026 as the proposed player for phone and workstation

Nothing was built, run, called or paid for. Init is approved. Each test still needs separate approval.

## Role

A small C library reads the scene package, fits the author's words and media into slots and draws through ThorVG's C interface. It is compiled to WebAssembly (WASM, compiled code for browsers) for the phone app and natively for the workstation.

## Must not

- Hold easing equations or define motion. It looks up samples.
- Require a compiler on the phone.
- Turn on WASM threads at first.

## Documented facts

Read in documentation on 2026-12-28.

- [ThorVG](https://github.com/thorvg/thorvg) is MIT licensed, has a C++ core with C bindings (`-Dbindings="capi"`), offers software, GL, WebGL and WebGPU drawing, and reads SVG Tiny, Lottie and TTF or OTF text.
- Version 1.1.3 is dated 15 October. The page shows no year.
- Building ThorVG needs a C++ compiler, although our code is C.
- [Web package sizes](https://github.com/thorvg/thorvg.web/pull/429) in uncompressed bytes: software-only Lottie player 668,601, lighter software build 301,122, full 1,009,394. These are not our build.
- No ThorVG SVG export was found.
- Emscripten turns C code into WASM. Its [version 7.0.0](https://chromium.googlesource.com/external/github.com/emscripten-core/emsdk/+/refs/heads/upstream/release_7.0.0) is dated November 2026.
- Faster math (`-msimd128`) needs Chrome 91 or newer.
- [Threads](https://emscripten.org/docs/porting/pthreads.html) need two special server headers (COOP and COEP). Those headers can break popup windows.

## Not verified

- Our download size, speed, memory use and text fit on a real phone.
- That native and WASM builds draw matching frames.

## Open questions

- Which ThorVG build and version do we pin?
- Does long Spanish text fit with the chosen typefaces?

## First proof

[P2, then P3](mytake-tool-spec-v6.md#proofs-before-the-renderer-is-accepted). If either fails, a small Canvas 2D drawer (the browser's own drawing surface) plays the same package.

## Next action

P2 needs a package from P1 or a hand-written one, and separate approval.
