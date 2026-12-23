# OpenReel-AXI · Prepare the edit and verify the result

Use the reviewed workstation installation of `openreel-axi` for the editor route. A phone visitor needs no workstation. Keep a paper walkthrough offline. Select a specific approved package, its own inventory and matching coverage ledger. Read the installed package’s instructions. Check the version, help and coverage before proposing operations.

```sh
"$tool" --version
"$tool" --help
"$tool" coverage --inventory "$pkg/data/inventory.json" --ledger "$pkg/data/coverage.json"
```

Here `pkg` is the selected package directory and `tool` its absolute executable path. Do not assume it is on PATH. With a reviewed offline policy, use `tools` and `describe` to check exact pinned descriptors. A catalog entry, a successful mock or a planned call cannot establish live availability. If access is missing, return the plan and the blocker.

## Translate the approved storyboard

| Need | Candidate names to verify in the installed catalog | Evidence required |
|---|---|---|
| Isolated project and vertical composition | `get_app_state`, `create_project`, `create_sequence` | Approved project identity, 1080 × 1920 target and timebase |
| Place cleared local assets | `import_media_from_path`, `add_track`, `add_clip` | Actual returned media, track and clip IDs, intended frame ranges |
| Apply the selected motion | `set_clip_transform`, `add_keyframe`, `add_transition` | Correct crop, timing, readable first and last frames |
| Preserve exact captions | `add_subtitle`, `export_captions` | Matching language, non-overlapping cues, transcript and last question visible |
| Produce a reviewed local file | `get_export_options`, `export_video` | Supported format, new destination, terminal status, independent decode and playback |

Map only the operations the edit needs. Candidate names are not a batch. Resolve arguments from installed descriptors and returned IDs. Check support for each effect, including how captions appear in the final video. Send only approved media and editing instructions. Keep raw preference history out of the project.

## Live boundary

Even a probe can open the editor. Require separate authority for a native connection and each scoped effect. Use a disposable isolated editor with verified project, save target, allowed roots, exclusive control, fresh paths and the matching private policy and approval receipt. Keep endpoint files and credentials out of the skill. A flag alone never grants approval. If a required operation is blocked, stop that route and preserve the storyboard. Never bypass the wrapper.

On interruption or partial failure, preserve results and receipts. Verify what took effect before another decision. Do not retry a mutation or overwrite the source. A queued job remains pending. Check the delivered file against the approved frame plan, duration, orientation, audio, credit and captions. Play the whole reel muted on the target phone. Report missing evidence separately for preview, export, device playback and approval. A workstation file alone cannot pass the Android export check.
