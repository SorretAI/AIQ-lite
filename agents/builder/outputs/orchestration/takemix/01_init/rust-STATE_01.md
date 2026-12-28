# Rust gate | STATE_01

Stage: Init, checked 2026-12-28

Status: approved at Init on 28 December 2026 as the proposed checker and packager

Nothing was built, run, called or paid for. Init is approved. Each test still needs separate approval.

## Role

Rust checks untrusted input, enforces limits and fingerprints and puts encoded frames into an MP4 video file. It runs natively on the workstation, with a command line, and as WebAssembly on the phone. [What the gate accepts](mytake-tool-spec-v6.md#what-the-gate-accepts) lists the rules.

## Must not

- Draw anything in the product.
- Let anything [the rules refuse](mytake-tool-spec-v6.md#what-the-gate-accepts) through.

## Documented facts

Read in documentation on 2026-12-28.

- [resvg](https://docs.rs/crate/resvg/latest) 0.51.0 (7 December 2026) is Apache-2.0 or MIT, handles static SVG and works in WebAssembly. Its parser family is the candidate for SVG checks.
- [muxide](https://docs.rs/crate/muxide/latest) 0.5.0 (19 October 2026) is MIT or Apache-2.0 and writes MP4 only, not WebM.
- [wasm-bindgen](https://github.com/rustwasm/wasm-bindgen/releases) 0.2.130 (30 October 2026) connects Rust and JavaScript.
- WebCodecs, the browser's video encoder interface, is [shown as supported](https://caniuse.com/webcodecs) on current Android Chrome. The app must still call `VideoEncoder.isConfigSupported()`.
- The fallback is MediaRecorder, which writes MP4 [since Chrome 126](https://developer.chrome.com/release-notes/126) and records in real time.

## Not verified

- Production maturity of muxide.
- H.264 at 1080 by 1920 and AAC audio on target phones. Both are unknown.

## Open questions

- What size and count limits should packages have?
- Is muxide mature enough, or is another writer needed?

## First proof

[P4](mytake-tool-spec-v6.md#proofs-before-the-renderer-is-accepted).

## Next action

Draft limits for review and ask for separate approval to run P4.
