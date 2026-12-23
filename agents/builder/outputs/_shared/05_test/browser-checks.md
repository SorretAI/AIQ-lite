---
type: verification-contract
revision: 5
---
# Browser, accessibility and manual control

Three different tasks share these tests. The public PWA offers a help guide, the offline reviewer exercises synthetic screens, and a private operator can later authorize one visible debugging step. Never ship debugging control or an unrestricted browser agent to a visitor.

## Offline browser driver

The proposed `tests/browser.mjs --fixture library --offline` opens only the isolated fixture with local assets and fake responses. Use Chrome DevTools to inspect network, storage, cache, service-worker lifecycle, responsive sizing, console errors and the exact share payload. Emulate unsupported features and a cold start. Deny network egress outside the fixture. Record unexpected request categories and marker presence, never full payloads.

Use a pinned local [axe-core](https://github.com/dequelabs/axe-core) build in the test context for accessibility checks. Record rule ID, impact, screen and sanitized element reference. Fail on an unresolved serious or critical violation. Review all other findings and incomplete checks individually. Test 320, 390 and 768 CSS pixels, rotation, 200% zoom, both languages, focus order, escape and return from a dialog, text contrast, reduced motion, captions and screen-reader names. Verify layout and reading order manually on a phone. A clean automated scan alone cannot establish accessibility.

Test the editor, confirmation, error, help, generated story, receipt and count states. Verify no off-device draft, no stale approval, no cropped CTA, no silent metrics and no required signup. Save the redacted result with the assigned test report.

## Private AXI driver

AXI is the agent-facing command boundary. The separate axe-core check above owns accessibility. Proposed private command name `chrome-devtools-axi`. No such command is assumed installed. Chrome desktop and a selected Android Chrome tab use CDP. Firefox needs independently tested BiDi support. Use a visible isolated profile for real tasks. ADB setup and device selection require the operator.

| Command grammar | Effect |
|---|---|
| No arguments, or `status [--task ID]` | Local bounded status, total and explicit empty state. No attachment |
| `plan --task ID` | Validate an operator-owned allowlist, origin, expiry, adapter and target. No navigation |
| `open --task ID` | Open one approved visible test window or attach to the selected test tab |
| `step --task ID --step ID` | One predefined navigation within the approved origin |
| `detach --task ID` | Cancel pending work, cease observation, release only owned connections and verify |
| `resume --task ID` | Require fresh authorization on a newly checked safe page |
| `close --task ID` | Close only owned test resources. Repeated release is a no-op. Leave the person's window intact |

IDs use 1–64 lowercase letters, digits and hyphens. No prompt, stdin, arbitrary URL, executable, script, device command or raw selector. One task, one explicit target, one action per invocation. Proposed limits are 15 minutes per authorization, 15 seconds per action, 16 KiB per local task, 4 KiB per receipt. Reject unknown fields, arguments or duplicate flags before work. Trust only a reviewed local task store and independent authorization. Resolve selects the private root before implementation. Spawn fixed argument arrays only. No implicit device or transport fallback.

Print bare version for `-v`, `-V` or `--version`. Help via `-h` or `--help` lists arguments and safe examples. Help, version and invalid input create no files or connections. Use [TOON](https://toonformat.dev/reference/spec.html) scalar results and actionable errors on stdout, redacted diagnostics on stderr. Exit 0 for a completed step or verified no-op, 1 for operational refusal, uncertainty or failure, 2 for usage errors. For successful detach the proposed response is

```toon
task: "fixture-onboarding"
status: "human_required"
reason: "sign_in"
attached: false
next: "Continue manually in the visible window."
```

Write only redacted private receipts with alias, time, operation, result and owned cleanup. Do not save page bodies, screenshots, URLs, serials, cookies, secrets or debug endpoints. Record no receipt for a pure probe. On lost connection, unexpected redirect or timeout, stop. A requested detach requires independent proof of no remaining observer. Never continue polling. If proof fails, stop with unknown state and require a fresh, uninstrumented session.

The person handles logins, CAPTCHA, account creation, permissions, payments, consent and final submissions. Disconnect before these boundaries. Recheck authorization after any takeover. Test a second fake device, mismatched tab, expired approval, stale redirect, disconnection during detach, repeated cleanup and no activity during manual control. Review each live target separately.

Design references checked 23 December 2026 UTC include [Chrome remote debugging](https://developer.chrome.com/docs/devtools/remote-debugging/) and [Firefox remote protocols](https://firefox-source-docs.mozilla.org/remote/). The driver and its independent control tests remain unbuilt.
