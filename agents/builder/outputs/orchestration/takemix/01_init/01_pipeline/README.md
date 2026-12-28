# Review queue · MyTake

**Current work · 02-contract.** Nothing to run in this repository now. The full version is built first in private code ([build order](../../02_contract/02_decisions/v7-01-build-order.md)). The next public step is the free app export. The [stage 1 contract](../../02_contract/mytake-stage-1-contract.md) is replaced. The sections below are the earlier record. The v6 approvals ([scope v6](../../02_contract/02_decisions/v6-00-scope.md), [walkthrough r2](../../02_contract/02_decisions/v6-01-trace.md)) are replaced by scope v7 and kept for history. Keep the [v5 scope](00-scope.md) and [trace r1](01-trace.md) as approved history. [Card 02](02-contract.md) describes v5. The [review desk](../../CONTEXT.md) owns status.

## 00.1 · Public self-service and private operations

**[Approved direction · v6 00.1](../../02_contract/02_decisions/v6-00-1.md).** Someone working independently should be able to reproduce the entire fictional campaign and adapt it for their own business. Keep all five phone formats free. The optional waitlist introduces the pre-alpha AIQ suite after a useful result.

Include the design Markdown, editable brief, scene descriptions, reusable assets, templates, production instructions and troubleshooting. Each operator controls their accounts, private records, publishing and costs. See the [proposed independent rehearsal](../mytake-walkthrough-r2.md#rebuild-the-campaign-from-public-files).

**Alternative considered.** A read-only campaign demonstration would take less work to package but leave people without editable inputs.

## Seven days of setup help

**00.2 · Approved on 28 December 2026.** See the [recommendation](../mytake-tool-spec-v6.md#recommendations). After a useful result and a voluntary join, what can $1 buy for seven days if every step remains documented and usable for free? Compare [the offer](../mytake-blueprint-v6.md#how-people-discover-aiq-lite) with [the skip and expiry paths](../mytake-walkthrough-r2.md#b--one-campaign-two-facebook-placements). Bring one concrete support request and show how someone could solve it alone.

## Items reviewed inside Init

These rows list the items of the consolidated review. 00.1 was approved on 23 December 2026. The [recommendations for 00.2 to 00.10, the license and the waitlist wording](../mytake-tool-spec-v6.md#recommendations), the rest of scope v6 and walkthrough r2 were approved on 28 December 2026. Only linked decisions record approval. Prefix review records with v6 to keep them distinct from the [historical decisions](../../02_contract/02_decisions/CONTEXT.md). Preserve prior decisions by revision.

| Review | One decision | Input to inspect |
|---|---|---|
| [00.1](../../02_contract/02_decisions/v6-00-1.md) | Where does public self-service end? | [Product boundary](../mytake-blueprint-v6.md) |
| 00.2 | What can the optional seven-day service offer while every free capability remains usable? | [Offer and skip paths](../mytake-walkthrough-r2.md) |
| 00.3 | Who owns and independently reviews each handoff? | [Roles](../mytake-tool-spec-v6.md#4-references-and-ownership) |
| 00.4 | Which design choices should carry across productions? | [Creative inputs](../mytake-tool-spec-v6.md#keep-three-inputs-distinct) |
| 00.5 | What must the shared renderer prove on the phone? | [Renderer proofs](../mytake-tool-spec-v6.md#proofs-before-the-renderer-is-accepted) |
| 00.6 | What can one approved campaign safely generate? | [Campaign example](../mytake-walkthrough-r2.md) |
| 00.7 | Which selected inputs may leave the phone for a workstation or provider? | [Integrations](../mytake-tool-spec-v6.md#3-deployment-and-integrations) |
| 00.8 | Which first Facebook experiment and primary measure should we review? | [Measurement boundaries](../mytake-tool-spec-v6.md#measurement-boundaries) |
| 00.9 | What may MoA observe and MAB use? | [Observation limits](../mytake-tool-spec-v6.md#3-deployment-and-integrations) |
| 00.10 | Is the revised scope internally consistent? | [Blueprint](../mytake-blueprint-v6.md) and [D1–D8 impact](../mytake-tool-spec-v6.md#5-decisions-for-master) |
| 01A | Does the personal path survive every refusal? | [Trace r2, case A](../mytake-walkthrough-r2.md) |
| 01B | Can a reviewer distinguish a visit, activation, join and payment? | [Trace r2, case B](../mytake-walkthrough-r2.md) |
| 01C | Does a disconnected workstation leave the phone usable? | [Trace r2, case C](../mytake-walkthrough-r2.md) |
| 01D | Can someone make a scene with their own graphics, with and without AI? | [Trace r2, case D](../mytake-walkthrough-r2.md#d--make-the-clock-scene) |

For any later item use one [assignment packet](handoff.md), one writer and one independent reader. Record the applicable revision, positive case, refusal and human decision. A PR review or merge alone cannot advance a product gate.

## Carried into Card 02

- Preserve [02.1–02.5](../../02_contract/02_decisions/CONTEXT.md). Reconcile two editable suggestions, deliberate saves and style offers on the next matching reel with the older editing and [prediction](../../../../../../../.agents/skills/mytake-openreel/predict.md) guidance. The earlier vote threshold cannot delay an explicit choice.
- Recheck library steps 7–12, both page orders, format delivery, per-destination decisions and the [approved invitation](../walkthrough.md#12--the-invitation). Keep the earlier generic [offer copy](../../02_contract/access-and-offer.md) as historical context.
- Resolve evidence of an actual share before considering any threshold for optional history review. Keep personal style memory independent of comment analysis and MAB.
- Reconcile [work orders](../../02_contract/work-orders.md), pending assignment names and new verification needs before assigning anything. Keep S1–S4 and commercial operations separate.

## Existing v5 queue for reference

The table preserves earlier dependencies. It does not assign the work below.

| Card | Human decision | Evidence |
|---|---|---|
| [00 · Scope](00-scope.md) | Is the first free result useful? | [Blueprint](../takemix-blueprint.md) and [D1–D8](../takemix-tool-spec.md#5-decisions-for-master) |
| [01 · Trace](01-trace.md) | Can someone reconstruct both the message and its measurement? | [Library story](../walkthrough.md) |
| [02 · Contract](02-contract.md) | Which behaviors and effects are approved? | [Contract and annexes](../../02_contract/takemix-contract.md) |
| [03 · Resolve](03-resolve.md) | Does the plan name paths, risks, tests and rollback? | [First Sol packet](../../03_resolve/sol-handoff.md) |
| [04a · Workspace](04a-workspace.md) | Can the reader follow the files alone? | Fictional three-stage example |
| [04b · Capture](04b-inbox.md) | Can the person save and reopen a private draft? | Intake and offline storage evidence |
| [04c · Text](04c-review.md) | Does the destination receive the exact reviewed words? | Comparison and cancellation |
| [04c1 · Art](../../02_contract/media.md#04c1--illustration-and-carousel) | Is the carousel legible and cleared? | Ordered files, credit, alt text |
| [04c2 · Reel](../../02_contract/media.md#04c2--recreate-the-story-as-a-reel) | Does the approved reel play correctly? | Timed script, export, playback and probe |
| [04c3 · Page](../../02_contract/page-and-placement.md#04c3--page-generator) | Does the CTA match the page? | Offline HTML/CSS/SVG export |
| [04c4 · Placement](../../02_contract/page-and-placement.md#04c4--one-destination-one-placement) | Is each destination distinct? | Mock host, receipts, withdrawn link |
| [04c5 · Counts](../../02_contract/page-and-placement.md#04c5--measurement-contract) | Are clicks, loads and unknowns labeled correctly? | Fake two-link experiment |
| [04d · Optional edit](04d-provider.md) | Can someone bring their own AI and return to manual editing? | Computer guide, canceled and stale edits |
| [04e · Installation](04e-install.md) | Can one phone finish and decline every offer? | Bilingual help, iPhone feedback, [trial and skip paths](../../02_contract/access-and-offer.md) |
| [04f · Contributions](04f-contributions.md) | Can a stranger safely improve the project? | Public file and rights review |
| [05 · Test](05-test.md) | Can an independent person reproduce the claims? | [T01–T18](../../02_contract/acceptance.md) |
| [06 · Run](06-run.md) | Which device and service claims were observed? | Authorized phone rehearsal and separate [service gates](../../02_contract/work-orders.md#service-work-separate-from-the-public-candidate) |
| [07 · Return](07-return.md) | Which candidate, if any, is ready? | Final report, rollback and recommendation |

**Follow-up.** [08 · Play testing](08-play.md) opens planning at first visitors. It has its own review and gives no permission to invite testers or submit to a store.

For v6 use the [v6 work orders](../../02_contract/mytake-work-orders-v6.md). The [v5 table](../../02_contract/work-orders.md) is reference. It gives the earlier candidate paths, scripts, test IDs and results. Each 04c substep is a separate assignment even though they share annexes. A service rehearsal cannot ride on the phone approval.
