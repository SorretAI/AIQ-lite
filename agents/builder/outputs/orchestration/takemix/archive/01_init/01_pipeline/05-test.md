# 05 · Check the candidate independently

**Owner** Independent verifier, T2. **Inputs** Candidate from 04f and matrix from 03. **Output** Sanitized `05_test/mytake-test-report.md` for [T01 to T31](../../02_contract/mytake-acceptance-v6.md) tied to the exact revision. Keep raw observations private.

## Do

1. Build from a clean copy of the proposed public files. Run the offline matrix with synthetic web share requests, a test destination, simulated service and fake waitlist identities.
2. Exercise both languages, screen reader labels, malformed shares, interrupted drafts, approval after edits, cancellation and service failures.
3. Inspect permissions, requests, service worker caches, public files and history. Check that the help guide and demonstration match the candidate. Record observations by test ID.

## Independent checks

- [ ] Reproduce a positive and negative case independently of the author. Compare the actual handoff text.
- [ ] A direct visitor completes the core flow offline. A copied invitation cannot activate paid help, AI or tracking in the fixture.
- [ ] No private endpoint, lead, secret, signing key, support transcript or debug tool leaks into the package.

**Return** Revision, commands, pass, fail, blocked or untested per case and the smallest reproducer for each failure.

**Human gate** Select one approved rehearsal and device or send failures back to their originating card.
