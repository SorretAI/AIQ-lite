---
type: contract-annex
revision: 6
decision: pending
---
# Campaign and offer

[Contract](mytake-contract-v6.md) · [Matrix](mytake-acceptance-v6.md) · [Walkthrough r2](../01_init/mytake-walkthrough-r2.md)

Everything here is proposed. No campaign, page, list or checkout exists.

## Campaign

The library sample comes from [case B](../01_init/mytake-walkthrough-r2.md#b--one-campaign-two-facebook-placements). Its copy is exact.

| Output | Sample copy or content |
|---|---|
| Facebook text post | “One library link. Three cards for the neighborhood. See how the question takes shape.” |
| Facebook carousel | Closing clock, then a quiet hour with a book, then an empty chair and the invitation |
| Campaign landing page | The same promise, a readable example and **Try MyTake** |
| Short video | 0–3 s clock hand moves, 3–6 s the take appears, 6–9 s three cards unfold, 9–12 s hold the call to action. Include captions and transcript |

**Rebuild and adapt.** Follow [the paper check](../01_init/mytake-walkthrough-r2.md#rebuild-the-campaign-from-public-files). A person rebuilds all four outputs from public files, then adapts them to a different business. No old wording or links remain and the original stays intact. An asset with unclear rights holds its outputs.

**Without AI.** Every output has a route without AI, using Lobster art or our own 3D plates.

## Measurement

The first experiment compares a Facebook text post with a carousel. The measure is Try MyTake presses per 100 recorded page loads, over the same window. A load is not a person. It needs a separately approved hosting plan and counting review. Until then, compare only the numbers Facebook shows.

A **held** proposal adds the event `kind=cta_press` on campaign pages only, never on personal pages. It has the same limits, duplicate removal, retention and refusal rules as the [v5 `source_click`](page-and-placement.md#04c5--measurement-contract). There is no tracking across services. It stays off until its own review.

The [v5 placement rules](page-and-placement.md#04c4--one-destination-one-placement) and the [v5 `/p/<code>` open rules](page-and-placement.md#04c5--measurement-contract) also apply to campaign pages. Counted links are held until hosting and counting are approved.

## Two different invitations

| Name | What it is |
|---|---|
| Carousel closing question | The last card's question to readers, for example about joining the writer |
| Waitlist invitation | The offer to join the list, shown after a useful result |

## Waitlist invitation

The approved wording is [step 12](../01_init/walkthrough.md#12--the-invitation), quoted exactly.

| Moment | English | Español |
|---|---|---|
| Opening | **Ever hit send three topics too late?** | **¿Terminas de escribir y el grupo ya cambió de tema?** |
| Offer help | Your voice belongs in the conversation. We’ll help you automate the rewrites for each group so you can share your take while the story’s still fresh. | Tu voz también cuenta. Te ayudamos a automatizar las adaptaciones para cada grupo y compartir tu opinión mientras el tema sigue vivo. |
| Choice | **Join the free waitlist** · Keep creating | **Unirme gratis a la lista** · Seguir creando |
| Secondary note | Join early to help shape how we compare posts and spot trends. | Si te apuntas ahora, puedes ayudarnos a decidir cómo comparar publicaciones y detectar tendencias. |
| After joining | **Get 7 days of hands-on help for $1.** Bring one task you keep repeating. We’ll help you set it up in AIQ-Lite. | **Recibe 7 días de ayuda personalizada por $1.** Elige una tarea que repites a menudo y te ayudamos a configurarla en AIQ-Lite. |

After joining, also show the pre-alpha text of [case B](../01_init/mytake-walkthrough-r2.md#b--one-campaign-two-facebook-placements), quoted exactly.

> **EN** The full AIQ suite is still in development, before alpha. Joining the list is free. We have no access date to promise.
>
> **ES** La suite completa de AIQ sigue en desarrollo y aún no ha llegado a la fase alfa. Unirte a la lista es gratis. Todavía no hay fecha de acceso.

## Offer text

This wording is proposed.

| Language | Text |
|---|---|
| EN | Bring one setup or automation problem. For $1 you get seven days of help with it by message, plus one recheck. |
| ES | Trae un problema de configuración o de automatización. Por $1 recibes siete días de ayuda por mensaje con ese problema y una revisión final. |

The step 12 “After joining” text appears after joining. The short offer text above appears on the review screen before any payment. The short offer text is the binding limit.

**Step 12 promises more than this narrowed help.** It says “We’ll help you automate the rewrites for each group”, which is one particular automation as a promise. It says “Bring one task you keep repeating. We’ll help you set it up in AIQ-Lite.” and “Get 7 days of hands-on help for $1.”, with no limit of one problem by message and one recheck. Step 12 is left unchanged. Decide whether to reword it.

## Sequence rules

These [v5 rules](access-and-offer.md#sequence-and-observable-outcomes) still hold.

| Rule | Behavior |
|---|---|
| When it appears | Once, after a reviewed result is saved, copied, exported or handed off. Never during capture or review |
| Canceled share | Never triggers the invitation |
| Decline | Ends the offer. No extras appear |
| Payment | A separate explicit confirmation, with one receipt and no duplicate charge |
| Renewal | None |
| Free formats | All five survive a decline and the end of the seven days |

No extras are listed for the first release, so the extras step is skipped and the total stays $1.

## Data boundaries

The [v5 data boundaries](access-and-offer.md#data-boundaries-and-human-check) bind here.

- The story, link, placement code and click history never go to the waitlist or the checkout.
- Joining needs no email or phone.
- A click, clone, fork, star or page load never enrolls anyone.
- A verified contact comes before paid follow-up.
- Membership records are stored separately.
- Joining or paying turns on no tracking.

## Terms still missing

Missing terms block checkout only: when the seven days start, reply times and capacity, refunds, the payment provider and what the recheck covers.
