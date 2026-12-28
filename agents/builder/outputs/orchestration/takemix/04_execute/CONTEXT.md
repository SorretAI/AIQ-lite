---
type: stage
stage: 04_execute
---
# Implement one accepted slice

**Inputs.** The [status page](../STATUS.md), one [step sheet](steps/CONTEXT.md) and the [build contract](../02_contract/mytake-contract.md). Follow the [global stage](../../../../04_execute/CONTEXT.md).

**Process.** Build one step on its own branch with the [OpenCode prompt](../03_resolve/opencode-prompt.md). Start step 02 only when `02_contract` and `03_resolve` each have an `approve` line under Decisions on the status page.

**Outputs.** The candidate in [`mytake/`](mytake/AGENTS.md) and one receipt per step in `receipts/` ([00](receipts/step-00.md), [01](receipts/step-01.md) and its [review](receipts/step-01-review.md)).

**Human check.** Inspect the file list, one allowed case and one refusal. Answer `approve`, `revise` or `hold`; a merge approves that step only. [Return to the dossier](../CONTEXT.md).
