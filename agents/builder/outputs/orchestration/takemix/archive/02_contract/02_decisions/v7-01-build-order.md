# v7 01 · Build order

**Replaced on 28 December 2026.** MyTake moved back into AIQ-Lite the same day and is built here in public. Full version first still applies. Separate private code and the later free app export do not. See rows 32, 34 and 72 of the [decision record](../../../decisions.md). The text below is history.

**Chosen · 28 December 2026.** Luisfe chose "Change something" on the stage 1 contract and asked for one literal, multi-stage contract that builds the full version for Luisfe's own use first. See the new [build order](../../01_init/mytake-scope-v7.md#build-order).

**Behavior.** The full version is built and tested in separate private code, with Luisfe as the only alpha user. It is prepared so it can be set up for a customer. Payments are tested in a sandbox, then go live. The free app is exported to this public repository after debugging, and then others are invited.

**Also chosen.** The public code moves from Apache-2.0 to AGPL-3.0 with a paid commercial option. The license files change in a separate pull request. Future original artwork uses CC BY-SA 4.0, which asks for credit and for adapted art to be shared under the same terms. It replaces CC BY 4.0.

**Proposed, not chosen.** Postiz sending comes with a customer's own installation, not the $1 pass.

**Replaced.** The [stage 1 contract](../mytake-stage-1-contract.md) and its [OpenCode prompt](../../03_resolve/mytake-stage-1-opencode-prompt.md) must not be run. Their text is kept for the later free app. Tests S1-01 to S1-14 are unrun.

**Limits.** This note approves no contract and allows no spending or live payments.

**Regression to catch.** Someone runs the old stage 1 prompt, or invites others before Luisfe has tested the full version.
