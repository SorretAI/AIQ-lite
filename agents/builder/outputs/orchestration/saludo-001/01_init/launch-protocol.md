---
type: proposal
tool: aiq-lite-local-launch
mission: invasion-world-tour/saludo-001
stage: 01_init
status: proposed
---
# Saludo 001 · minimal local launch protocol

**Proposed, unrun.** No self-hosted runner is registered, so the first acceptance test — authorized local playback of “Diesel Power” by The Prodigy through yt-dlp and mpv — has not been executed. This note and the draft workflow are proposal material only. They do not authorize installation, live playback, publication, payment or promotion.

## Discovered state

| Item | Observed |
| --- | --- |
| Public workspace | `SorretAI/AIQ-lite`, default branch `master`, public. Jujutsu and Git are colocated. |
| Private workspace | `SorretAI/AIQ`, default branch `master`, private. Nothing from it is copied here. |
| Latest architecture read | MyTake v6 blueprint, spec and walkthrough in open PR #1; 00.1 decision recorded in draft PR #2. Card 02 remains pending review. This proposal does not change MyTake files or gates. |
| Workstation tools | `jj` 0.48.0, `gh` 2.108.0, `yt-dlp` 2026.12.12, `mpv` 0.42.0, `ffmpeg` 9.1, `RTK-AXI` 0.2.0 with `RTK` 0.49.0. |
| RTK-AXI integration | OpenCode plugin and helper are installed. `rtk-axi rewrite --command 'git status'` returned `changed: true`, `decision: "ask"`. `yt-dlp --version` and `mpv --version` returned `changed: false`, `decision: "passthrough"`, exit 0. The pilot only rewrites four Git commands; playback commands pass through untouched. |
| GitHub Actions | Actions is enabled for the public repository with default workflow permissions `read`. Repository runner count is 0; no organization runner list is accessible; no local runner directory, process or user service exists. |
| Audio host | Active PipeWire sink and ALSA playback devices are present. Playback under a runner process is unverified because no runner exists. |
| Repository boundary | Verified locally: only public files are staged; private state, operator notes, credentials and private AIQ paths stay outside this branch. |

## Minimal protocol

The only trigger is **GitHub Actions manual dispatch** on the public repository. Never add `pull_request`, `push`, `schedule`, `workflow_run` or repository-dispatch triggers to this workflow.

1. **Human review and merge.** A person reviews the draft workflow and merges it to `master`. Manual dispatch only discovers workflows from the default branch.
2. **Start one ephemeral runner.** The operator creates a single-use just-in-time runner with label `aiq-local` from an active desktop session so it inherits the audio environment. `run.sh` exits and deregisters after one job. Never register a persistent runner service, never reuse it for pull requests and delete the runner directory afterward.
3. **Dispatch one bounded playback job.** The operator runs:
   ```sh
   gh workflow run local-playback.yml -R SorretAI/AIQ-lite --ref master \
     -f query='Diesel Power The Prodigy' -f preview_seconds=30
   ```
4. **Observe once.** Read the single run log. The workflow does not check out the repository, does not load repo scripts and uses no third-party action. It checks the actor and `master` ref, requires `contents: read`, downloads at most one result into a temporary directory, plays a 30-second local preview with `mpv --no-video`, removes the temporary directory on exit and stops the ephemeral runner.
5. **Stop.** Any refusal, network error, wrong track, audio-device error or unexpected output ends the attempt. Do not retry automatically or fall back to another media source.

### Guardrails

- Public-running-workflow boundary: dispatch is restricted to actor `SorretAI` on `refs/heads/master`; the job runs only on the dedicated `[self-hosted, linux, aiq-local]` label.
- No persistent runner exposure to public pull requests. Ephemeral, one job, removed after use.
- No repository checkout, no secrets, no credentials, no upload, no publishing and no audio retained after the job.
- Local playback only. Do not redistribute the downloaded media.
- RTK-AXI stays in its pilot scope; the workflow calls `yt-dlp` and `mpv` directly and does not depend on RTK rewriting.
- MyTake v6 stays free, local-first and self-service; this protocol adds no hosted service, waitlist, payment or tracking.

## First acceptance test

Authorized local playback of **“Diesel Power” by The Prodigy** for a 30-second preview. Pass requires all of the following:

- one manual-dispatch run completes successfully on the ephemeral `aiq-local` runner;
- the log shows one downloaded temporary track from the yt-dlp query;
- `mpv` exits 0 and sound is audible on the workstation;
- the temporary directory is gone after the job;
- the runner is deregistered and no persistent runner or repo change remains.

The mission names the playback authorized, but the dispatch path cannot run before the workflow is merged and a runner is approved. No direct download or playback bypass was attempted.

## Rollback and next decision

Before merge, close the draft pull request. After merge, revert the workflow commit and remove any leftover ephemeral runner directory. The proposal document can remain as a historical note or be removed in the same revert.

**Open decisions for the human:** approve the draft workflow and ephemeral-runner model; confirm the 30-second preview (full track needs a separate decision); confirm the active audio output on the workstation. After approval and merge, the next action is one ephemeral runner plus one manual dispatch, observed once by the operator.
