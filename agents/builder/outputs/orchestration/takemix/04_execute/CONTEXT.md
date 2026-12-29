---
type: stage
stage: 04_execute
---
# 04_execute · Build one step at a time

**Inputs.** The [status page](../STATUS.md), the [contract](../02_contract/mytake-contract.md), one [step sheet](steps/CONTEXT.md), the [build reference](steps/reference.md) and the [global stage](../../../../04_execute/CONTEXT.md).

**State.** The [status page](../STATUS.md) says which step is open and whose turn it is.

**Process.** Build one step on its own branch with the [prompt](../03_resolve/opencode-prompt.md). A step starts only after `approve` lines for `02_contract`, `03_resolve` and the step before it.

**Outputs.** Code in [`mytake/`](mytake/AGENTS.md). One receipt and one review per step in `receipts/`, linked from the [status page](../STATUS.md).

**Your decision.** Check the file list, one allowed case and one refusal. Answer `approve`, `revise` or `hold`.
