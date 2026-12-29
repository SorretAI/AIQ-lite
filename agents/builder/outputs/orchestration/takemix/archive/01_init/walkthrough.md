---
type: paper-trace
revision: 5
trace_revision: 1
decision: approved
fixture: library
---
# MyTake · One library story, two audiences

**Card 01 · Approved paper walkthrough · 23 December 2026 UTC.** Luis approved revision 1 at `866d6c205db6d6c0bdb85a27b029b0acc1e22ff5` on [scope v5](01_pipeline/00-scope.md) at `298bfcf6`. These twelve choices describe how MyTake should feel to use. The story, counts and order are fictional. No app, device, service or payment was tested.

## 01 Cloud · Open on a phone

### 1 · See a finished take

A neighbor sends two links. You want to invite friends to the library after work. You open AIQ-Lite in a browser. The top half of the screen holds a small finished article.

> **MyTake ON.**
>
> **Could we use one later evening at the library?**
>
> I’d use the library after work if it stayed open later. Which evening would you pick?
>
> **Read the original** · **MyTake ON** · Use another link

Below it, tap a 15-second tutorial. The article stays still while the recording zooms in on a carousel and reel, their two destinations and the activity on each link. Label the counts as examples. Captions, stills and a transcript cover both languages. Skip the recording and every action remains available.

### 2 · Start immediately

**MyTake ON** starts from the example’s source and language. **Use another link** opens an empty source field. A link already shared into the app goes straight to source review. No registration, installation or desktop is needed.

Start in the browser. After a useful result, **Turn ON MyTake** can offer installation with **Maybe later**. Keep this separate from the invitation in step 12. On a later visit try **Share → MyTake / Compartir → MyTake**. If the target is missing, **I’m stuck / Necesito ayuda** shows **Copy link → Paste / Copiar enlace → Pegar** and returns you to the same draft.

### 3 · Choose the source

Paste the neighbor’s message. No automatic clipboard read or article fetch. The two halves of the screen show **Library hours** (`https://example.org/library`) and **Weekend events** (`https://example.org/events`). Tap the first, type **1** or enter **library**. In Spanish try **biblioteca**. Confirm the full address. A single link skips the comparison. Ambiguous input asks for clarification.

Keep only the selected source. The neighbor’s words and second link stay out of the draft. In `source.md` mark it unchecked until the author verifies it. No permission for copied art is assumed. The source does not establish a change of hours.

## 02 Workbench · Find the words

### 4 · Choose an angle

Choose **Share my opinion / Dar mi opinión** or **Start a conversation / Iniciar una conversación**. A text field lets you bypass the prompts at any time. For this run choose conversation. Use the following idea and optional question as the original `submission.json` fixture for comparison.

```json
{
  "url": "https://example.org/library",
  "take": "I would go to the library more often if it stayed open after work.",
  "cta": "Which evening would you pick?",
  "language": "en"
}
```

### 5 · Choose the post that sounds like you

| First panel | Second panel |
|---|---|
| Ever get off work just as the library closes? If it stayed open late one night, which night would you pick? | Imagine a quiet hour among the books after work. If the library stayed open late, who’d come with me? |

Both use the same story. One invites a vote, the other invites company. **Write my own take / Escribir mi propia opinión** stays available. Choose the second suggestion. Keep the original and selected wording in `review.json`. Selection never sends.

**Optional computer rehearsal.** Copy only the selected sentence, language and an instruction to the member’s own AI workspace. Decline “Everyone needs longer hours.” Edit the sentence on the phone, then return a late reply. Keep the newer wording. The direct route skips this exchange.

### 6 · Edit and share

Edit the first line directly in the preview. **Refine / Ajustar** can revisit a particular part just before sending. Cancel restores the previous copy. Applying a change invalidates affected approvals and previews. The reviewed English `message.txt` is

```text
I’d love a quiet hour among the books after work.

If the library stayed open late, who’d come with me?

https://example.org/library
```

Try a separate Spanish version with no invitation.

```text
Iría a la biblioteca después del trabajo si cerrara más tarde.

https://example.org/library
```

Both previews contain exactly one original link. **Share now / Compartir ahora** opens the chooser. Try canceling, returning to the draft and copying instead. If clipboard permission fails, select the words manually. Keep edits visible if storage fails. Never claim they were saved. This is a complete free path. The invitation in step 12 can follow a successful result here.

### 7 · Make it visual

Tap **Make it visual / Darle vida**. Compare a single poster with a three-card carousel, then compare warm reading lamps with bold cyan and magenta. **Describe your own idea / Describe tu idea** is available at both decisions. Choose the warm carousel. The clock catches attention, the book carries the personal line and the empty chair carries the question. Preserve source credit, alt text and order in `media.md`.

### 8 · Watch the reel

Show the full captioned vertical preview first. The [OpenReel skill](../../../../../../../.agents/skills/mytake-openreel/SKILL.md) guides the workstation edit. Keep the phone flow independent. This script illustrates timing only.

| Time | Picture | Caption |
|---|---|---|
| 0–3 s | Clock at dusk | I’d love a quiet hour |
| 3–6 s | Lamp lights a book | among the books after work. |
| 6–9 s | View widens to the table | If the library stayed open late, |
| 9–12 s | A second chair appears | who’d come with me? |

Under **Refine**, compare gentle motion with quick cuts or describe a new direction. Preview changes again. An optional, local style memory uses deliberate comparisons only. The author can pause, correct or delete it. Audience clicks never train it. A real phone export must still be proved.

### 9 · Preview the landing page

Open **Take first / Opinión primero** by default. Switch to **Reel first / Reel primero** if a reel exists. Preview in place without counting. Keep the reel paused, the author’s invitation visible and **Read the original / Leer el original** accessible. Record the order and public fields in `page.md`. Nothing is published by previewing.

A friend who taps **MyTake ON** gets a clean draft with just the source and chosen language. Leave opinions, private notes, approvals, audience and tracking details behind. No sales pitch in the post or story page.

## 03 Guild · Prepare and follow up

### 10 · Prepare several destinations

Set up both rows together. **Adapt for this audience** uses the context the author supplies about each group or feed. Review any suggestion against the group’s norms and the author’s voice. No private conversations are read. For the neighborhood group, keep the invitation to join. For the public feed, try “What would you do with one extra hour at the library? I’d spend mine reading after work.”

For this example the author keeps the carousel unchanged and accepts the public edit. Regenerate and recheck the affected reel, captions, page and message. Keep the first version intact. Choosing a different destination does not authorize a send.

| Destination | Format | Separate fictional page link |
|---|---|---|
| Neighborhood group | Carousel | `https://example.org/p/37k2b5d9m3w8t4n6c2r5y9q8xa` |
| Public feed | Revised reel | `https://example.org/p/42w3m8agf27h51d0xg9ktbsne6` |

Counting starts off for each destination. Try one uncounted share, then separately approve each counted link for the example below. Warn that anyone with a link can view its page. Verify each address before adding it after the original source, separated by a blank line. Inspect each final message and send manually. Each destination has its own `placement.json`. If hosting times out, leave its status unknown and reconcile before retrying. A direct source-only share remains available.

**First unclear transition · returning from another app.** What can MyTake know when you come back? The proposed screen shows **Handed off** only when the phone confirms that step. An explicit cancel or failure shows **Canceled** or **Failed**. An uncertain return shows **Unknown**. Offer **I posted it** and **Add post link**. Never infer a confirmed post, retry automatically or disturb another destination.

### 11 · Check My Takes by destination

Open a destination and inspect its history in date order. The following observations come from separate destinations over the same fictional 24-hour window.

| Destination | Evidence | Opens | Clicks on the original |
|---|---|---|---|
| Neighborhood group | Author marked sent | 2 including a reload | 0 |
| Public feed | Post link saved | 2 | 1 |
| Friends | Direct message copied | Unavailable | Unavailable |
| Another group | Chooser canceled | Unavailable | Unavailable |

Refresh `counts.json` and replace the prior snapshot. A reload is not evidence of a second person. A zero needs complete coverage. Keep platform-reported clicks separate. Confirm withdrawal of the group link. Refresh again. Its counts become unavailable, the public feed link remains active and previously sent copies may remain elsewhere.

### 12 · The invitation

Replay the first useful result. A single invitation appears after the author saves, copies, exports or hands off a reviewed take. A canceled chooser alone does not qualify. Never interrupt composition or stack this with the installation prompt.

| Moment | English | Español |
|---|---|---|
| Opening | **Ever hit send three topics too late?** | **¿Terminas de escribir y el grupo ya cambió de tema?** |
| Offer help | Your voice belongs in the conversation. We’ll help you automate the rewrites for each group so you can share your take while the story’s still fresh. | Tu voz también cuenta. Te ayudamos a automatizar las adaptaciones para cada grupo y compartir tu opinión mientras el tema sigue vivo. |
| Choice | **Join the free waitlist** · Keep creating | **Unirme gratis a la lista** · Seguir creando |
| Secondary note | Join early to help shape how we compare posts and spot trends. | Si te apuntas ahora, puedes ayudarnos a decidir cómo comparar publicaciones y detectar tendencias. |
| After joining | **Get 7 days of hands-on help for $1.** Bring one task you keep repeating. We’ll help you set it up in AIQ-Lite. | **Recibe 7 días de ayuda personalizada por $1.** Elige una tarea que repites a menudo y te ayudamos a configurarla en AIQ-Lite. |

**Rehearse both languages.** Choose **Keep creating** and verify every format and guide remains available. On a separate visit, claim a spot without email or phone. Decline the trial and see no upsell. Then try the paid route with a fictional order.

| Action | What changes |
|---|---|
| Review terms and choose seven days for $1 | First optional extra appears immediately. No charge yet |
| Skip all extras | Base $1 + extras $0 = $1 total |
| Verify a fictional follow-up contact and confirm payment | One simulated receipt. Replaying confirmation leaves one receipt |
| Reach expiry | Public self-service continues. No automatic renewal, hosted AI or advanced analytics |

The invitation uses the feeling of missing a moment. It makes no claim that others get more engagement, that places are running out or that a feature is guaranteed. Keep commercial terms, support limits, refunds and the trial clock open for separate approval.

**For the next contract review.** Reconcile the welcome and guided choices with 04b–04c. Check the reel preference controls and alternative page order in 04c2–04c3. Carry independent destination edits, cancellation and history into 04c4–04c5. Use the invitation here in place of the earlier generic speed pitch when reviewing 04e and T16.

**Human review.** Card 01 is approved. The [contract](../02_contract/takemix-contract.md) is a separate Card 02 decision and remains pending review.
