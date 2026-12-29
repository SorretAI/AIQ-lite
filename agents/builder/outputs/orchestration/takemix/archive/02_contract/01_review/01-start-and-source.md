---
type: review-sheet
step: "01"
decision: pending
---
# 01 · Start and source

**History.** Revision 5, replaced by scope v7 and the [build contract](../mytake-contract-long-2026-12-28.md). Do not build from it.

**Review notes for steps 1–3.** Return to the [review map](CONTEXT.md). Compare the approved [walkthrough](../../01_init/walkthrough.md) with the [v5 contract](../takemix-contract.md), especially capture and save behavior. These notes do not bind the contract.

| Step | Inherited direction |
|---|---|
| [1 · See a finished take](../../01_init/walkthrough.md#1--see-a-finished-take) | Show the finished fictional article and optional tutorial. Keep actions available if the tutorial is skipped. |
| [2 · Start immediately](../../01_init/walkthrough.md#2--start-immediately) | **MyTake ON** carries only source and language. **Use another link** opens an empty field. Start in the browser. Offer installation after a useful result. If Share is missing, show how to copy and paste the link. Never read the clipboard automatically. |
| [3 · Choose the source](../../01_init/walkthrough.md#3--choose-the-source) | Let the person select a source by tap or text. Ask for clarification when ambiguous. Do not fetch the article or carry neighboring words into the take. |

## Draft saving

**02.3 · Option A selected on 23 December 2026 UTC.** Only deliberate **Save draft** stores work on this device. There is no autosave, account or cloud requirement. Show **Saved** only after success. Mark **Unsaved changes** and warn before leaving when possible. Reopening can recover the last successful save while local data remains. Back within the flow preserves edits without saving. Confirm before deleting the selected local draft.

**Contract reference** [v5 capture and storage](../takemix-contract.md#3-input-and-output-contract) and [failure semantics](../takemix-contract.md#4-interface-configuration-and-failure-semantics).

**Proposed checks remain unrun.** T04 checks saved and unsaved changes on reopening, interrupted save with the previous save intact and edits visible, an offer to copy, and isolated deletion.

**Affected slices** 04b and 04e. **Related sheet** [02 · Write and review](02-write-and-review.md).

**Proposed checks** [T02–T04 and T15](../acceptance.md).

- **Success** Choose the library link from two pasted links and continue with only that source.
- **Refusal** Ambiguous source input asks for clarification and does not open either link.
