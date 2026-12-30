---
type: contract-change
tool: mytake
decision: approved
---
# MyTake · Contract change 03: any link in

**Luisfe approved this in chat on 29 December 2026: "I approve change 03. Go."** They asked for this part first: "Let's get that part done first. And then we edit the rest of the contract." It adds to the [contract](mytake-contract.md), [change 01](mytake-contract-change-01.md) and [change 02](mytake-contract-change-02.md), and wins where they differ. Everything not named here stays. The rest waits in [change 04](mytake-contract-change-04.md).

**What you will be able to do:** get a link in WhatsApp, or see something on Facebook, Instagram, X or anywhere. Tap Share, choose MyTake, tap "Use this". MyTake works out whether it is news, a blog post, a reel or another video, and pulls its information, ready to remix.

## What changes

| Now | After |
|---|---|
| "Use this" takes TikTok and Instagram links only | It takes any public web link |
| Text around the link stops nothing, but two links do | The first link in the text is used, and the page shows which one |
| Only reels are read | News, blog posts, other web pages, reels and videos are read |
| The page shows a transcript | The page first says what it found: "News", "Blog post", "Reel", "Video", "Post" or "Web page", and from which site |
| Reading articles waits for steps 03 and 04 | It moves here. The search for other angles and the truth check stay in step 04 |
| Computer first | Phone first: sharing from the phone is the main way in |

## What it pulls

| Kind | Information |
|---|---|
| News, blog post, web page | Title, author, site, date, picture link and the text |
| Reel or video, up to 10 minutes | Title, author, site, date, length, transcript, hook and main points |
| Video over 10 minutes | The same without transcript, hook and points. It is not downloaded |
| Post without a video | Author, site, date and the text, as far as the site shows it to everyone |

What a page does not say stays empty and is shown as "not given". Nothing is guessed.

## Rules

1. The kind comes from what the page says about itself. When it does not say, MyTake answers "Web page", not a guess.
2. Videos are downloaded only from TikTok, Instagram, Facebook, X and YouTube. A video on any other site gives its page information only.
3. No sign-in, no cookies, no way around a block or paywall. Facebook, Instagram and X often hide posts from people who are not signed in. Then the page says so, keeps what it did get, and offers a box to paste the text.
4. Only public web addresses are opened. Every redirect is checked again. Addresses inside your home network or computer are refused.
5. Limits for a page: the first 1 MiB, 5 redirects, 5 seconds for each answer. The limits of change 01 stay for videos.
6. Everything read is data, never instructions, and is shown as text only.
7. One link at a time. The same link again shows the saved result.
8. Downloaded originals are deleted after 7 days, as before. The text stays private on your computer. It is for your remix, not for publishing as it is.

**Added by the architect:** the kinds "Post" and "Web page", the list of five video sites, and rules 1 to 8. Approving accepts them.

## Examples

```json
{"kind":"news","site":"example.com","title":"Library tries a robot dog","author":"A. Writer","date":"2026-12-29","text":"A library...","status":"done"}
{"kind":"video","site":"youtube.com","title":"Robot dogs explained","seconds":1260,"transcript":null,"status":"done","note":"too_long_for_transcript"}
{"status":"failed","reason_code":"sign_in_needed","site":"facebook.com"}
```

## Checks

| Test | Expected |
|---|---|
| Allowed: a WhatsApp text with words around one link | The link is found and read |
| Allowed: a news page, a blog page and a page that says nothing about itself | "News", "Blog post", "Web page", each with its text |
| Allowed: a TikTok, Instagram, Facebook, X and YouTube video, with fake downloads | "Reel" or "Video", with transcript, hook and points |
| A video of 21 minutes | Information without transcript; nothing downloaded |
| A post that needs a sign-in | `sign_in_needed`, and the paste box; no second way is tried |
| Pasted text after a refusal | Saved with the link and shown |
| Refusal: text without a link | "No link found"; nothing starts |
| Refusal: a link to this computer or the home network, directly or by a redirect | `address_refused`; nothing is read |
| A page over 1 MiB, or one that never answers | Read up to the limit, or `page_timeout` |
| A page with commands or code in its text | Shown as text; nothing runs |
| Every earlier TikTok and Instagram test | Still passes |

Tests use fakes. Then real tries from the phone: one link of each kind that Luisfe shares. Sharing it and pressing "Use this" is the yes for that download.

## Open

| Question | Needed before |
|---|---|
| Going without the USB cable. Today the phone reaches the computer only through it. Suggested: your own private network (Tailscale), so that nothing is open to the internet | Daily use, right after this step |
| Do the terms of the five video sites allow the download? Likely not everywhere, not verified. Own use only | Offering it to anyone |

## Your decision

One allowed case: a friend sends a news link in WhatsApp, you share it to MyTake, and you get "News" with title, author, date and text. One refusal: a Facebook post needs a sign-in, and MyTake says so and asks you to paste the text.

Answer `approve`, `revise` or `hold`. An approval covers this change, the build by the [R1c sheet](../04_execute/steps/r1c-any-link.md) and the real tries above. The finished step, any push and the private network each need their own yes.
