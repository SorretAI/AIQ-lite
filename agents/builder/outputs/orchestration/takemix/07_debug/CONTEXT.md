---
type: stage
stage: 07_debug
---
# Correct the earliest failure and return

**Inputs**. [bug list](bugs.md), `../05_test/mytake-test-report.md`, `../06_run/mytake-live-report.md` or explicit blocker, and [return card](../01_init/01_pipeline/07-return.md). Follow the [global stage](../../../../07_debug/CONTEXT.md).

**Process**. Send defects to the owning slice. Re-run affected tests and document open issues, candidate revision and rollback.

**Outputs**. `mytake-final.md` and `return-to-master-mytake.md` here. Keep one candidate.

**Human check**. Master checks scope and evidence. The owner separately accepts, holds or promotes an exact revision. [Return to the dossier](../CONTEXT.md).
