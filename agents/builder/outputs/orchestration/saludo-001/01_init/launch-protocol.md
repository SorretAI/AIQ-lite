---
type: proposal
tool: aiq-lite-local-launch
mission: invasion-world-tour/saludo-001
stage: 01_init
status: proposed
---
# Saludo 001 · minimal local launch protocol

**Proposed, unrun · acceptance PENDING.** No self-hosted runner is registered, so the first acceptance test — authorized local playback of “Diesel Power” by The Prodigy through yt-dlp and mpv — has not been executed. This public note is the reproducible protocol only. The executable workflow, recorded operator approvals, workstation details and private state live outside the public repository; no executable self-hosted workflow is kept here.

## Discovered state

| Item | Observed |
| --- | --- |
| Public workspace | `SorretAI/AIQ-lite`, default branch `master`, public. Holds this protocol only; no executable runner workflow. |
| Private workspace | Private operator repository, default branch `master`. Holds the executable workflow and approval boundary; operational configuration remains in private state. |
| Latest architecture read | MyTake v6 blueprint, spec and walkthrough in open PR #1; 00.1 decision recorded in draft PR #2. Card 02 remains pending review. This proposal does not change MyTake files or gates. |
| Workstation prerequisites | yt-dlp, mpv, FFmpeg with FFprobe, an active audio output and the ephemeral-runner prerequisites must be verified privately before launch. Exact tool versions, host identities and audio setup stay in private state. |
| Provider authorization | Acquisition is restricted to one explicitly authorized provider named in the recorded operator approval. Search queries, other hosts, disallowed redirect targets and non-global network destinations fail closed. |
| GitHub Actions | Manual dispatch only, read-only workflow token and no persistent runner. Exact runner identity and configuration stay in private state. |
| Logical identity | `aiq-lite.local` is a logical project identity only. Nothing in this protocol depends on DNS or mDNS resolution for that name. |
| Repository boundary | This branch contains only public protocol material. Executable workflow, private state, operator approvals, notes, credentials and local paths stay outside Git. |

## Minimal protocol

The executable path is triggered only by **GitHub Actions manual dispatch**. Never add `pull_request`, `push`, `schedule`, `workflow_run` or repository-dispatch triggers.

1. **Human approval and separate merges.** A person approves the public protocol and the private executable workflow separately, then merges each to its repository’s default branch. Manual dispatch only discovers workflows from the default branch. The operator records an approval privately containing the approval reference, approver, UTC timestamp, authorized provider, exact source URL and fixed 30-second preview.
2. **Start one ephemeral runner.** The operator starts a single-use just-in-time runner from an active desktop session so it inherits the audio environment. It exits and deregisters after one job. Never register a persistent runner service, never reuse it for pull requests, and delete the runner directory afterward.
3. **Provide the recorded approval and source.** The operator supplies the recorded approval reference and the exact HTTPS source URL from the authorized provider. The workflow requires a matching private approval record and rejects search queries, non-HTTPS inputs, unapproved providers, non-global network destinations, disallowed redirect targets and mismatches. It fails closed with no default source and no automatic fallback.
4. **Dispatch one bounded playback job.** After approval and merge, the operator runs the approved workflow from the private operator repository:
   ```sh
   gh workflow run <approved-workflow> \
     -f approval_ref='<recorded-approval-ref>' \
     -f source_url='<authorized-https-source-url>'
   ```
5. **Observe once.** The workflow does not check out the repository, load repository scripts, use a third-party action or read secrets. It checks the authorized initiator and default-branch ref, isolates yt-dlp and mpv from inherited configuration, routes acquisition through a loopback-restricted network guard limited to the authorized provider and globally routable destinations, prepares a fixed 30-second local segment, verifies the segment with FFprobe, plays it under a separate playback watchdog, removes temporary media and logs on exit, and stops the ephemeral runner. Job logs show only fixed status lines and exit codes; no source URL, media metadata, temporary path or raw tool output appears in logs or receipts.
6. **Stop.** Any refusal, validation error, network error, wrong source, audio-device error or unexpected output ends the attempt. Do not retry automatically or fall back to another media source.

### Guardrails

- **Private execution boundary:** the executable workflow lives outside the public repository; dispatch is restricted to the authorized initiator on the default branch and to the dedicated ephemeral runner. Public AIQ-Lite carries no self-hosted runner workflow.
- **Fixed 30-second preview:** the duration is not a dispatch input. The prepared local segment is verified with FFprobe and bounded by a separate playback watchdog.
- **Authorized provider only:** acquisition requires a recorded operator approval bound to the exact source URL and authorized provider. Search queries, unapproved hosts, disallowed redirects and non-global destinations fail closed; no automatic source fallback.
- **Sanitized logs and receipts:** no source URL, media metadata, temporary paths, raw yt-dlp/mpv output, credentials or secrets appear in logs or receipts. Receipts record only fixed metadata and no source URL or raw tool output.
- **No persistent runner exposure to public pull requests.** Ephemeral, one job, removed after use.
- **No repository checkout, no secrets, no credentials, no upload, no publishing and no audio retained after the job.** Local playback only; do not redistribute the downloaded media.
- **Logical identity only:** `aiq-lite.local` names the project; it is not a hostname dependency. Optional Android-to-host USB handshake and any tunnel activation require separate human authorization and are not activated by this protocol.
- **MyTake and RTK-AXI remain unchanged** by this proposal.

## First acceptance test

Authorized local playback of **“Diesel Power” by The Prodigy** for a fixed 30-second preview, **PENDING human approval**. Pass requires all of the following:

- one manual-dispatch run completes successfully on an ephemeral runner in the private operator repository;
- the recorded operator approval matches the exact HTTPS source URL and authorized provider;
- the FFprobe-verified local segment is 30 seconds and mpv exits 0 with sound audible on the workstation;
- the temporary directory, temporary media and temporary logs are gone after the job;
- the runner is deregistered and no persistent runner or repository change remains;
- the sanitized receipt records only fixed metadata and no source URL or raw tool output.

No direct download or playback bypass was attempted. Full-track playback needs a separate human decision.

## Rollback and next decision

Before merge, close the draft pull requests. After merge, revert the workflow commit in the private repository and the protocol commit in the public repository, then remove any leftover ephemeral runner directory.

**Open decisions for the human:** approve the private executable workflow and public protocol; record the operator approval with the authorized provider, exact HTTPS source URL, approval reference and fixed 30-second preview; confirm the active audio output on the workstation. After approval and merges, the next action is one ephemeral runner plus one manual dispatch, observed once by the operator.
