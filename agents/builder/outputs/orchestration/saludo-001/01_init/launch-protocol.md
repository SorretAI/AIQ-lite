---
type: proposal
tool: aiq-lite-local-launch
mission: invasion-world-tour/saludo-001
stage: 01_init
status: proposed
---
# Saludo 001 · minimal local launch protocol

**Proposed, unrun · acceptance PENDING.** No self-hosted runner is registered, so the first acceptance test — authorized local playback of “Diesel Power” by The Prodigy through yt-dlp and mpv — has not been executed. This public note is the reproducible protocol only. The executable workflow lives in the private `SorretAI/AIQ` repository; no executable self-hosted workflow is kept in this public repository.

## Discovered state

| Item | Observed |
| --- | --- |
| Public workspace | `SorretAI/AIQ-lite`, default branch `master`, public. Jujutsu and Git are colocated. Holds this protocol, not the executable runner workflow. |
| Private workspace | `SorretAI/AIQ`, default branch `master`, private. Holds the executable `.github/workflows/saludo-001-local-playback.yml`; its `.gitignore` allowlist is limited to that one workflow path. |
| Latest architecture read | MyTake v6 blueprint, spec and walkthrough in open PR #1; 00.1 decision recorded in draft PR #2. Card 02 remains pending review. This proposal does not change MyTake files or gates. |
| Workstation tools | `jj` 0.48.0, `gh` 2.108.0, `yt-dlp` 2026.12.12, `mpv` 0.42.0, `ffmpeg` 9.1, `RTK-AXI` 0.2.0 with `RTK` 0.49.0. |
| RTK-AXI integration | OpenCode plugin and helper are installed. `rtk-axi rewrite --command 'git status'` returned `changed: true`, `decision: "ask"`. `yt-dlp --version` and `mpv --version` returned `changed: false`, `decision: "passthrough"`, exit 0. The pilot only rewrites four Git commands; playback commands pass through untouched. |
| GitHub Actions | Actions is enabled with default workflow permissions `read`. Runner count is 0 in the public repository and 0 in the private repository. No local runner directory, process or user service exists. |
| Audio host | Active PipeWire sink and ALSA playback devices are present. Playback under a runner process is unverified because no runner exists. |
| Repository boundary | Verified locally: this branch contains only public protocol material. Executable workflow, private state, operator notes, credentials and private AIQ paths stay outside Git. |

## Minimal protocol

The executable path runs only in private `SorretAI/AIQ` and is triggered only by **GitHub Actions manual dispatch**. Never add `pull_request`, `push`, `schedule`, `workflow_run` or repository-dispatch triggers.

1. **Human approval and separate merges.** A person approves the public protocol and the private executable workflow separately, then merges each to its repository’s `master`. Manual dispatch only discovers workflows from the default branch.
2. **Start one ephemeral runner.** The operator creates a single-use just-in-time runner with label `aiq-local` from an active desktop session so it inherits the audio environment. `run.sh` exits and deregisters after one job. Never register a persistent runner service, never reuse it for pull requests and delete the runner directory afterward.
3. **Provide an operator-approved source.** The operator supplies an explicit authoritative HTTPS URL and a human approval reference. Search queries, `ytsearch`, non-HTTPS inputs and fallback sources are rejected by the workflow.
4. **Dispatch one bounded playback job.** After approval and merge, the operator runs:
   ```sh
   gh workflow run saludo-001-local-playback.yml -R SorretAI/AIQ --ref master \
     -f approval_ref='<human-approval-ref>' \
     -f source_url='<operator-approved-https-url>' \
     -f preview_seconds=30
   ```
5. **Observe once.** The workflow does not check out the repository, does not load repo scripts and uses no third-party action. It checks the actor and `master` ref, requires `contents: read`, downloads at most one result into a temporary directory, plays a 30-second local preview with `mpv --no-video`, removes the temporary directory on exit and stops the ephemeral runner. Job logs show only fixed status lines and exit codes; yt-dlp/mpv output and media paths are captured in temporary files and removed.
6. **Stop.** Any refusal, validation error, network error, wrong source, audio-device error or unexpected output ends the attempt. Do not retry automatically or fall back to another media source.

### Guardrails

- **Private execution boundary:** the executable workflow lives only in private `SorretAI/AIQ`; dispatch is restricted to actor `SorretAI` on `refs/heads/master`, and the job runs only on the dedicated `[self-hosted, linux, aiq-local]` label. Public AIQ-Lite carries no self-hosted runner workflow.
- **Authorized source only:** operator-approved explicit HTTPS source, no search query, no default media URL and no automatic source fallback.
- **Sanitized logs and receipts:** no source URL, media metadata, temporary paths, raw yt-dlp/mpv output, credentials or secrets appear in logs or receipts. Receipts record only run identity, duration, exit classification, cleanup and runner removal.
- **No persistent runner exposure to public pull requests.** Ephemeral, one job, removed after use.
- **No repository checkout, no secrets, no credentials, no upload, no publishing and no audio retained after the job.** Local playback only; do not redistribute the downloaded media.
- **RTK-AXI stays in its pilot scope:** the workflow calls `yt-dlp` and `mpv` directly and does not depend on RTK rewriting.
- **MyTake v6 stays free, local-first and self-service;** this protocol adds no hosted service, waitlist, payment or tracking.

## First acceptance test

Authorized local playback of **“Diesel Power” by The Prodigy** for a 30-second preview, **PENDING human approval**. Pass requires all of the following:

- one manual-dispatch run completes successfully on the ephemeral `aiq-local` runner in private `SorretAI/AIQ`;
- the operator-approved HTTPS source resolves one temporary track;
- `mpv` exits 0 and sound is audible on the workstation;
- the temporary directory and temporary logs are gone after the job;
- the runner is deregistered and no persistent runner or repo change remains;
- the sanitized receipt records only fixed metadata and no source URL or raw tool output.

No direct download or playback bypass was attempted. Full-track playback needs a separate human decision.

## Rollback and next decision

Before merge, close the draft pull requests. After merge, revert the workflow commit in the private repository and the protocol commit in the public repository, then remove any leftover ephemeral runner directory.

**Open decisions for the human:** approve the private executable workflow and public protocol; provide the operator-approved authorized source URL and approval reference; confirm the 30-second preview (full track separately); confirm the active audio output on the workstation. After approval and merges, the next action is one ephemeral runner plus one manual dispatch, observed once by the operator.
