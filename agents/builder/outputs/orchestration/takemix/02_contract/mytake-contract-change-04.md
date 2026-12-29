---
type: contract-change
tool: mytake
decision: pending
---
# MyTake · Contract change 04: from the reel to your own video

**Draft of 29 December 2026. Not up for a decision yet.** Luisfe wants [change 03](mytake-contract-change-03.md), any link in, built first, and edits this page afterwards. It changes the [contract](mytake-contract.md) and changes [01](mytake-contract-change-01.md) to 03, and wins where they differ. Everything not named here stays.

**The purpose, by Luisfe:** share anything to MyTake and press "Use this". MyTake pulls its information and says whether the footage may be used. If not, it is inspiration for your own new video, which you post after your yes.

## What changes

| Now | After |
|---|---|
| No footage from the shared reel, a rule the page never mentions | Every reel shows "Inspiration only" or "Footage allowed". "Inspiration only" is the default |
| Footage from the shared reel is never used | It may be used only when "Footage allowed" is set by rule 2 |
| MyTake reads only the words of the reel | It also studies the picture: shots, cuts, timing and words on screen |
| Order: R1, R1b, R1c, R2 to R5 | Order: R1, R1b, R1c, **R1d**, R2 to R5. Nothing else is built in between |

## Steps

| Step | You do | You see |
|---|---|---|
| R1d Study the reel (new) | Read it. Set "Footage allowed" only if it is true | The footage line, and a shot list: start, length, a small still and the words on screen |
| R2 Your take | Type comments if you like. Press record and talk | Your comments, and your words as text, which you can correct |
| R3 New video | Watch it. Change it and remake it | Your own vertical video, with your voice, your words on screen and source credit |
| R4, R5 Post | Say yes to that exact video, text and accounts | The answer of each platform on its own line |

## Rules

1. MyTake cannot know whether footage may be used. It never guesses, and a public or downloadable video is not permission.
2. "Footage allowed" needs one reason from you: "I made it", "The creator gave me permission" or "It has a license that allows reuse", with a note or link. The reason is saved with the reel. Credit alone is not a reason.
3. You can take "Footage allowed" back. A video already made with that footage then loses its yes and has to be remade.
4. Inspiration means the idea, the kind of hook, the rhythm and the structure. The new video does not copy the reel shot by shot, its sentences or its sound.
5. The study runs on your computer. Stills are for you to look at. They never go into the new video while the reel is "Inspiration only", and are deleted with the original after 7 days. The shot list stays.
6. Sending stills to an online AI for a description is off. It needs its own yes.
7. Your voice goes from the phone to your computer and nowhere else.

**Added by the architect:** rules 1 to 7, the three reasons and the shot list. Luisfe asked to be told whether footage may be used and to use the reel as inspiration. Approving accepts how that is done. Rule 2 also loosens Luisfe's earlier choice "Only the idea" ([rows 99 and 122](../decisions.md)), for allowed footage only.

## Parked

Not worked on until the named step needs it: changes to the OpenReel editor screen (R3), the signed-in browser and the second computer (R4), Postiz (R4), misheard words and points cut mid-sentence (Luisfe said later).

## Examples

```json
{"source":"tiktok","status":"done","footage":"inspiration_only","shots":[{"start_ms":0,"length_ms":2400,"screen_text":"Wait for it"}]}
{"footage":"allowed","reason":"creator_permission","note":"Message of 29 December"}
{"error":"footage_reason_missing"}
```

## Checks

| Test | Step | Expected |
|---|---|---|
| Any new reel | R1d | "Inspiration only" |
| Refusal: "Footage allowed" without a reason | R1d | `footage_reason_missing`; stays "Inspiration only" |
| Allowed: a sample reel with three known cuts | R1d | Four shots with the right times, and their words on screen |
| A reel with no cuts or no words on screen | R1d | One shot, or "No words on screen"; no error |
| Original is 7 days old, with a fake clock | R1d | Original and stills deleted; shot list kept |
| New video from an "Inspiration only" reel | R3 | No picture or sound from the original |
| "Footage allowed" is taken back after a video used it | R3 | The yes is gone; a remake is needed |

Tests use fakes and sample videos made for the test. Each real download still needs Luisfe's yes.

## Open

| Question | Needed before |
|---|---|
| Which program reads the words on screen | R1d sheet |
| Post first to TikTok, as in change 01, or to Facebook | R4 |
| Do TikTok's terms allow the download? Likely not, not verified. Own use only | Offering it to anyone |

## Your decision

One allowed case: you share a TikTok, press "Use this", and get its words, its shots and "Inspiration only". One refusal: you set "Footage allowed" without a reason, and nothing changes.

No answer is needed now. After R1c works, Luisfe edits this page and then answers `approve`, `revise` or `hold`. R1d needs its own sheet and approval.
