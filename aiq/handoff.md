---
type: handoff-contract
---
# Handoffs through Master

For one story use [the three stage contracts](master/CONTEXT.md). The specialist reads the named inputs and returns the specified artifacts to Master. Keep the reference, author's words, evidence, uncertainty and requested decision distinct. An edit reopens downstream review.

For tool work Master sends `aiq/master/<stage>/output/handoff-to-builder-<topic>.md` or provides the same information directly. Include task, tier, recipient, authority, allowed paths, input revisions, applicable instructions in the actual context, completion criteria and return evidence. Verify receipt before work begins. The [active Builder](../agents/builder/AGENTS.md) returns `07_debug/return-to-master-<tool>.md` in the selected dossier.

Record the human decision for the exact result: tool work in its [Builder approval record](../agents/builder/CONTEXT.md#approvals), anything else in the [blank review](../_templates/review.md). No direct onward delegation, external sharing, device access or publication follows from a handoff.
