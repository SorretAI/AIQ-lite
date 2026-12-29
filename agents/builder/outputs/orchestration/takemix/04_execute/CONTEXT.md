---
type: stage
stage: 04_execute
---
# 04_execute · Build one step at a time

**Inputs.** The [status page](../STATUS.md), the [contract](../02_contract/mytake-contract.md), one [step sheet](steps/CONTEXT.md), the [build reference](steps/reference.md) and the [global stage](../../../../04_execute/CONTEXT.md).

**State.** Paused after step 01. Steps 00 and 01 were written before the contract was approved. The sheet for step 02 is written after the contract is approved.

**Process.** Build one step on its own branch with the [prompt](../03_resolve/opencode-prompt.md). Step 02 starts only after `approve` lines for `02_contract`, `03_resolve` and step 01.

**Outputs.** Code in [`mytake/`](mytake/AGENTS.md). One receipt per step in `receipts/` ([00](receipts/step-00.md), [01](receipts/step-01.md) and its [review](receipts/step-01-review.md)).

**Your decision.** Check the file list, one allowed case and one refusal. Answer `approve`, `revise` or `hold`.
