---
type: contract-change
tool: mytake
decision: pending
---
# MyTake · Contract change 01: reels first, from the computer

**Draft. Not checked by a second reader. Not approved.** Changes the [contract](mytake-contract.md) approved at `92e24827` (old ID `29c7cf18`). Once approved, this page wins where the two differ. Everything not named here stays.

**What you will be able to do:** copy a TikTok link, click once, see what the video says, record your take, watch your new video, and post it with a yes.

## What changes

| Now | After |
|---|---|
| Articles first, reels in steps 09 to 11 | Reels first, steps R1 to R5 below. Articles continue later at step 03 |
| Phone first | Computer first. The phone shows in a window on the computer. Phone only comes later |
| MyTake posts nothing by itself. You press send | MyTake posts only after your yes to that exact video, text and accounts |
| Postiz is in no step, drafts only | Postiz posts in R4 and R5. Where it runs stays open |
| Voice: TBD | Your own recorded voice. No AI voice |
| Reel code: public or private undecided | Private, outside this repository. This page may be public |
| Your computer opens no port | The review page opens for this computer only, never for the network |
| A video goes on a MyTake page | A reel can be posted without a page. Its text credits the source |

**Stays:** all new video, with no footage from the shared reel. Credit to the source. Originals deleted after 7 days. AI labels. No realistic AI version of a real person. Paid services off. Blocks are not evaded.

## Steps

| Step | You do | You see |
|---|---|---|
| R1 Take in | Copy a link, click the icon | The transcript, the hook and the main points |
| R2 Your take | Press record and talk. Redo it as often as you like | Your words as text, which you can correct |
| R3 New video | Watch it. Change words, order or cover, and remake it | A vertical video: your voice, your words on screen, new graphics, source credit |
| R4 TikTok | Say yes once | "Posted", "private until TikTok's audit", "failed" or "not sure, check TikTok" |
| R5 The others | Pick the account set, say yes once more | The same answer for Instagram, Facebook and X, each on its own line |

## Rules

1. The clipboard is read only when you click, and only a TikTok or Instagram link is used. Anything else is ignored and not stored.
2. Download, transcription and your voice stay on your computer. Recording starts and stops only when you press the button.
3. The transcript is data, never instructions.
4. Suggested angles from an AI are optional. Without one, the reel still gets made from your voice.
5. A yes covers one exact video, text and account list. If any of them changes, the yes is gone.
6. An unclear answer from Postiz is never sent again by itself, so nothing is posted twice.
7. A platform that charges for a post counts as a paid service: off until you set a limit, then a yes to its cost.
8. Keys for Postiz are typed by you into Postiz or a private settings file. MyTake never shows or logs them.
9. If Postiz is not ready, the finished video can be put on the phone and TikTok opened with it. You press Post. Not proven yet.

**Added by the architect:** rules 1, 5, 6 and 9, and the limits below. Approving accepts them.

## Limits

One reel at a time. Reel up to 10 minutes and 200 MB. Your take up to 90 seconds. Download stops after 3 minutes, transcription after 15. The video limits of each platform are checked in the sheets for R4 and R5.

## Examples

```json
{"link":"https://www.tiktok.com/@example/video/1234567890","status":"done","transcript":"A library tries a robot dog...","points":["Children read more aloud"]}
{"video":"take-01.mp4","sha256":"example","text":"My take on the robot dog. Idea: @example","accounts":["example-tiktok"],"yes":true}
{"error":"yes_expired"}
```

## Checks

| Test | Step | Expected |
|---|---|---|
| Allowed: one real reel | R1 | Transcript and points; the original only on your computer |
| Refusal: clipboard holds something else | R1 | "No reel link found"; nothing stored |
| Refusal: private video or blocked download | R1 | `failed` with a reason; no workaround |
| Original is 7 days old, with a fake clock | R1 | Deleted |
| Another website or computer calls the review page | R1 | Refused |
| Record, correct, redo | R2 | Only your last take is used |
| Compare the video with the original | R3 | No picture or sound from the original; source credit present |
| Remake after a word change | R3 | New video; the old yes no longer counts |
| Post without a yes, or with an old one | R4 | `yes_expired`; nothing sent |
| Postiz does not answer | R4 | "Not sure, check TikTok"; no second try |
| One of three platforms fails | R5 | The other two stay posted; only the failed one can be tried again, with a yes |
| X while the paid limit is 0 | R5 | `paid_off`; nothing sent |

Tests use fakes. The first real download, the first real post and each new account need Luisfe's yes.

## Open

| Question | Needed before |
|---|---|
| Where Postiz runs, and which accounts go first | R4 |
| Does TikTok show posts to everyone, or only privately until its audit? | R4 |
| Do TikTok's terms allow the download? Likely not, not verified. Own use only, not for customers until decided | Offering it to anyone |

## Your decision

One allowed case: you say yes, and exactly that video goes to TikTok. One refusal: you change a word afterwards, and nothing is sent until you say yes again.

Answer `approve`, `revise` or `hold`. An approval covers this change to `02_contract` and the new order in `03_resolve`. Each step still needs its own sheet and approval.
