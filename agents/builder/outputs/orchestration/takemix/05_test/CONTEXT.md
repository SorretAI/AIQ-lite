---
type: stage
stage: 05_test
---
# Verify in isolation

**Inputs.** `../04_execute/mytake/` and tests S1-01 to S1-14 in the [stage 1 contract](../02_contract/mytake-stage-1-contract.md), once built. Follow the [global stage](../../../../05_test/CONTEXT.md).

**Process.** Use a clean public copy, synthetic data and [browser checks](../../../_shared/05_test/browser-checks.md). Keep the writer out of the independent verdict.

**Outputs.** `mytake-test-report.md` here, with one observed result and evidence reference per test.

**Human check.** Reproduce one failure and one success. Record any blocked claims before authorizing one rehearsal. [Return to the dossier](../CONTEXT.md).
