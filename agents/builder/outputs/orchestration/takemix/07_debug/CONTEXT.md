---
type: stage
stage: 07_debug
---
# 07_debug · Fix, retest, return

**Inputs.** The [bug list](bugs.md), `../05_test/mytake-test-report.md`, `../06_run/mytake-live-report.md` or a named blocker, the [contract](../02_contract/mytake-contract.md) and the [global stage](../../../../07_debug/CONTEXT.md).

**Process.** Send each fault back to the step that owns it. Rerun its tests. Record what stays open, the code version and how to roll back.

**Outputs.** `mytake-final.md` and `return-to-master-mytake.md` here.

**Your decision.** Accept, hold or promote one exact version.
