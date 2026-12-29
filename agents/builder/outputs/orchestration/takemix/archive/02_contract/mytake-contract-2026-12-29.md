---
type: build-contract
tool: mytake
decision: pending
---
# MyTake · Contract

This is the rule the code follows for milestone 1: MyTake working on your phone (steps 00 to 09).
Milestones 2 and 3 (online, Postiz, customers, payment) get their own addition later.
It needs your `approve` on the [status page](../../STATUS.md). Detail is in the [reference](../04_execute/steps/reference-2026-12-29.md); if they differ, this contract wins.

## Inputs

| What comes in | From | Format | Limits | Refused |
|---|---|---|---|---|
| Article link | Person, by paste or share | `http` or `https` address | 2,048 characters | Home or private network, user name in the address, redirect to either |
| Shared text | Phone share menu | Title, text, link | 32 KiB, 8,192 characters | Files, repeated or unknown fields |
| Page details | The linked website | HTML, preview picture | 1 MiB HTML, 5 MiB picture, 3 redirects, 5 seconds | Other file types, oversized picture |
| Words | Person | Title, hook, take, card text, question, picture description, summary | Take 2,400, summary 600 ([all limits](../04_execute/steps/reference-2026-12-29.md#limits)) | Over the limit, unknown language |
| Own picture | Person, optional | PNG or JPEG | 5 MiB, 16 megapixels | SVG and other files |
| Sign-in key | You, the owner | Key from the setup command | 5 wrong tries in 15 minutes | Wrong key |
| Publish yes | Person | Confirmation on screen | Signed-in owner, 10 pages a day | No confirmation, no summary |
| Page report | Page visitor | Reason and short note | 5 an hour | Unknown reason |

## Outputs

| What goes out | Form | Where | Must contain |
|---|---|---|---|
| Message | Plain text | Copy or share menu | Hook, take, question, the link exactly once |
| Picture post and carousel | 1080 × 1350 PNG, 1 or 3 | Share or save | "My take" or "Mi opinión", the words, source name and short link |
| Still | 1080 × 1920 PNG | Share or save | Hook and take |
| Reel and loop | Silent MP4 | Share or save | The words on screen; a still if video fails |
| Page | Web page on your computer; link preview picture | `/p/<name>` | Summary, original title, site and link, the take, "Make your own take", report form |
| Delete key | Shown once, kept on the phone | Phone | Lets that phone delete its page |
| Page address | Short text | On the picture and last reel frame, and a one-tap copy | Only once a public address is set (milestone 2) |
| Platform versions | Text and size for seven platforms | Share or save | Count against the limit, link advice |

## Guardrails

The code must never break these. Each has a test ID from the step sheets, a check by eye, or “review”: Claude checks this in the review and reports it.

1. **Source stays.** Every page shows the original link, and it cannot be hidden or changed (S08-T1, T6, T16).
2. **Quote little.** The summary is your own words; 12 copied words in a row draw a warning (S08-T8).
3. **Publisher's photo.** Never altered, drawn into a new picture or stored. It shows on your page only if you tick it, with credit (S08-T10, check by eye).
4. **You send.** MyTake posts nothing by itself. Sharing starts from your tap; a canceled share is never called sent (S04-T3).
5. **Preview, then publish.** A preview sends nothing. Publishing needs your yes, and the page matches the preview (S08-T3, T12, T15).
6. **Own AI only.** MyTake calls no AI service. Any rewording is your own AI, by copy and paste (S09-T5, T12).
7. **No reader tracking** or reader profiles. Unknown shows as unknown, never zero (S09-T9; tracking by review).
8. **History is off** until you turn it on (S09-T7).
9. **Drafts stay on the phone.** They are not synced (review).
10. **Accessible.** Keyboard only, 320 px wide, 200% zoom, reduced motion, touch targets 44 px, input text 16 px, picture descriptions, reel words on screen (S02-T12 covers size only; the rest check by eye, steps 03 to 08).
11. **Help** for installing and troubleshooting, in English and Spanish (S04-T7, T8).
12. **Show text as text.** No person's or website's words run as code (S08-T2).
13. **Public repository.** No secrets, private paths, customer details, sales text or prices beyond the $1 pass (review).
14. **Secrets are yours.** Agents never read, print or ask for them (review).
15. **Honest work.** One step per run, only its listed files. No spending, hosting, sign-up or deploy. Nothing is called passed that was not run (receipt and review).
16. **Offers, when built.** Price and renewal show before paying, each offer needs its own yes, "no" is visible, at most two paid options per screen, and canceling is online. Milestone 1 has no payment screen (check by eye).
17. **Pages outlive a pass.** When a pass ends, pages stay online and editing locks (no test yet: due in milestone 3).

## Done when

Until step 04, check on the computer.

| What you do | What you must see | Step | Automatic test |
|---|---|---|---|
| Open `http://localhost:8787/api/health` | An ok answer | 00 | S00-T1 to T4 |
| Sign in, reload, try a wrong key | Still signed in; wrong key refused | 01 | S01-T1 to T6 |
| Paste a real link, then a home network address | Title and picture; then a refusal | 02 | S02-T1 to T17 |
| Write, save, approve, edit | Draft returns; an edit cancels approval | 03 | S03-T1 to T7 |
| Install, share an article in, go offline | MyTake opens with your draft, or paste works; help in both languages | 04 | S04-T1 to T9 |
| Make and share a post, carousel and still | Readable pictures with credit; too much text is stopped | 05 | S05-T1 to T7 |
| Pick a rendered look | It works signed in and is hidden signed out | 06 (may skip) | S06-T1 to T5 |
| Make a loop and a reel | Smooth, silent video, or a still | 07 | S07-T1 to T10 |
| Preview, publish, open, report, delete | The page matches the preview, keeps the link, then is gone | 08 | S08-T1 to T16 |
| Fit one take to each platform | Right size, count and advice | 09 | S09-T1 to T12 |

Tests use fake outside services. A computer check never counts as a phone check.

## Runtime

One Cloudflare Worker in TypeScript with plain HTML, CSS and JavaScript, run on your computer with Node 24 or 26. The phone reaches it over Tailscale, a private network. Its database and file storage are local too. The only added runtime package is Mediabunny, for video. Step 02 asks Cloudflare's public DNS service for the address of the linked website.

## Interface and failures

- You use web screens. Routes and commands are in the [reference](../04_execute/steps/reference-2026-12-29.md).
- A server refusal is JSON `{"error":"code"}` with the right status, and changes nothing you typed. Unexpected errors also answer JSON `{"error":"failed"}`.
- Commands exit 0 for success, 1 for failure and 2 for wrong usage.
- Free use: your take, three starter looks, your own picture, sharing. Fetching a link and publishing are owner-only during the alpha.
- All looks, the page editor and platform voices need a paid level; you, as owner, have them.
- A build step stops if it breaks a guardrail, needs money or an account, or fails three times.

## Edge cases

| Case | What happens |
|---|---|
| Website slow or unreadable | You type the title |
| Edit after approval | Approval is cancelled |
| Phone cannot make video | Still picture |
| Share menu does not list MyTake | Copy and paste |
| Text does not fit a picture | Export is blocked |
| Phone lost | The delete key is lost; the owner takes the page down |

## Limits

Versions of outside tools and platform limits are unverified until the step that uses them checks them. The address guard cannot see which address the server finally connects to. Until step 02, the sign-in try limit has two gaps: parallel tries get past it, and a made-up address header skips it. On some phones “Install” may only add a shortcut.

## References

[Blueprint](../01_init/mytake-blueprint-2026-12-29.md) · [Tool spec](../01_init/mytake-tool-spec-2026-12-29.md) · [Plan](../03_resolve/mytake-plan-2026-12-29.md) · [Step sheets](../../04_execute/steps/CONTEXT.md) · [Decisions](../../decisions.md) · [License guide](../../../../../../../LICENSE-GUIDE.md)
