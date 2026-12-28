# Goose | STATE_01

Stage: Init, checked 2026-12-28

Status: on the bench, proposed for later

Nothing was built, run, called or paid for. No item here is approved.

## Role

Goose is optional, later, for heavy procedural work on the workstation. It would write the same [scene package](mytake-tool-spec-v6.md#scene-package) as [Lobster](lobster-STATE_01.md).

## Must not

- Be assumed to run inside the phone app.
- Put executable code or formulas into a package.

## Documented facts

Read in documentation on 2026-12-28.

- [Goose](https://github.com/aardappel/goose) is Apache-2.0. It emits one C file and calls C through `extern fn`.
- Prebuilt downloads cover Windows x64, Linux x64 (glibc 2.35 or newer) and macOS 13.3 or newer.
- [Command line](https://aardappel.github.io/goose/docs/command_line.html) options include `-o`, `--standalone`, `--header` and `--simd`.
- Its graphics module, `goose_gfx`, uses the SDL3 library.
- The project says Goose is new.
- It is 64-bit only. The author says support for WebAssembly (WASM, compiled code for browsers) "is not a simple fix" ([issue 134](https://github.com/aardappel/goose/issues/134), open in a copy dated 8 November 2026). See also [issue 246](https://github.com/aardappel/goose/issues/246) on 32-bit.
- A third-party [WASM port](https://github.com/compusophy/goose-wasm) exists. No license is stated. Third-party ports are weeks old, and [this one](https://github.com/compusophy/goose-wasm) reports stack overruns that corrupt neighboring data.

## Not verified

- The latest version. v2026.4 of 6 November 2026 was latest in a copy dated 22 November. A newer one probably exists.
- That it builds or runs our scene, or gives the same fingerprint from the same input.

## Open questions

- Which Goose version do we pin?
- Does the public recipe need more than the prebuilt downloads?

## First proof

The same scene as [P1](mytake-tool-spec-v6.md#proofs-before-the-renderer-is-accepted), only if Lobster fails it or heavy work needs Goose.

## Next action

Wait. No work is planned on the bench.
