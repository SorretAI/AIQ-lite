---
type: stage
stage: 01_init
---
# Review the free product and its campaign workflow

**Inputs.** The product request, [Init rules](../../../../01_init/CONTEXT.md), [approved v5 scope](01_pipeline/00-scope.md), [approved trace r1](01_pipeline/01-trace.md) and [selected directions through 02.5](../02_contract/02_decisions/CONTEXT.md).

**Process.** The current step is 01-init, one consolidated review of scope v6, then walkthrough r2. Start at the [stage checkpoint](STATE_01.md). Use the [review queue](01_pipeline/README.md) for the items. The [recommendations](mytake-tool-spec-v6.md#recommendations-awaiting-luisfe) await Luisfe and are not approved. Compare a successful independent use with a refusal. Reopen only decisions that depend on a changed input.

**Proposed outputs.** [Blueprint v6](mytake-blueprint-v6.md), [five-part specification v6](mytake-tool-spec-v6.md) and [walkthrough r2](mytake-walkthrough-r2.md). Language and AI notes: [Lobster](lobster-STATE_01.md), [Goose](goose-STATE_01.md), [Blender](blender-STATE_01.md), [C](c-STATE_01.md), [Rust](rust-STATE_01.md) and [AI generation](genai-STATE_01.md). Preserve the [v5 blueprint](takemix-blueprint.md), [spec](takemix-tool-spec.md) and [trace](walkthrough.md) at their existing paths.

**Human check.** Scope and walkthrough require distinct decisions for the new revisions. Card 02 is pending. There is no v6 contract. The [v5 contract](../02_contract/takemix-contract.md) is a reference, and a new one is written only after Init is approved. No Resolve, execution or live operation follows from this review. Return to the [dossier](../CONTEXT.md).
