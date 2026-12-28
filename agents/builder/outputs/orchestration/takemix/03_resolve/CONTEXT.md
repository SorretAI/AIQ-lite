---
type: stage
stage: 03_resolve
---
# Resolve before writing code

**Inputs.** The [build contract](../02_contract/mytake-contract.md) and its tests. Follow the [global stage](../../../../03_resolve/CONTEXT.md).

**Process.** Check dependencies and rights, one file owner per change, tests and rollback. Escalate any contract change.

**Outputs.** The [plan](mytake-plan.md), [step sheets](../04_execute/steps/CONTEXT.md) (kept in stage 04) and [OpenCode prompt](opencode-prompt.md). The [stage 1 prompt](mytake-stage-1-opencode-prompt.md) is replaced, and the [Sol handoff](sol-handoff.md) is retired v5 material.

**Human check.** Luisfe's written `approve`, recorded on the [status page](../STATUS.md). [Return to the dossier](../CONTEXT.md).
