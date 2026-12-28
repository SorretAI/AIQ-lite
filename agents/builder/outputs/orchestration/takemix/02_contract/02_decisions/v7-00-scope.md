# v7 00 · Scope v7

**Approved · 28 December 2026.** Luisfe chose "Yes to all" for [scope v7](../../01_init/mytake-scope-v7.md), including every row under [the assumptions](../../01_init/mytake-scope-v7.md#assumptions-approved-28-december-2026).

**Review basis.** Commit `b4bd0f5`. After approval, build stages 6 and 7 were swapped as the last assumption says, and the wording that depended on the old order was fixed.

**Limits.** The approval allows writing the stage 1 contract and prompt. It does not allow building, hosting or spending, and it approves no contract.

**Regression to catch.** A later contract sells Builder before the Postiz setup works, or treats this approval as permission to build.

**Impact.** The [stage 1 contract](../mytake-stage-1-contract.md) is replaced, see the [build order note](v7-01-build-order.md). Its tests S1-01 to S1-14 are unrun. The v6 scope, walkthrough and contract are replaced by scope v7 and kept for history.
