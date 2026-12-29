---
type: blueprint
tool: mytake
decision: pending
---
# MyTake · Blueprint

Written from the [approved scope](../archive/01_init/mytake-scope-v7.md) of 28 December 2026. It waits for your yes together with the contract.

## What it is

MyTake is a phone app for making your own version of a news story or article. You bring a link and your opinion. You leave with something worth sharing that still points to the original. It is more than a share button, because someone who sees your page can start their own take from it.

It is not a social network, a scheduler or a writer of opinions.

## Who it is for

1. You, Luisfe, as the only alpha user, with everything switched on.
2. A customer who pays to have their own copy set up.
3. Invited alpha users, after the bugs are fixed. Free use comes from the same public code.

## What the person does and sees

1. Shares an article into MyTake, or pastes its link.
2. Sees its title, site name and small preview picture, with credit.
3. Writes a hook, their take and a question. Optionally adds their own picture.
4. Reads the exact message and approves it.
5. Makes a picture post, a set of swipe cards, a still or a short silent video.
6. Writes a short summary in their own words (or pastes one from their own AI), previews the page and says yes to publish. Each take gets its own page.
7. Shares it from the phone's share menu, or saves the files.
8. Whoever opens the page reads the take, follows the link to the source, and can tap **Make your own take** or report the page. The maker can delete it from the same phone.

A person can stop at any point. Sharing never needs an account.

## Levels

| Level | What the person gets |
|---|---|
| Free | Their own take and picture, a starter set of looks, sharing |
| Paid pass ($1, seven days) | More looks, the page editor and a writing guide for each platform. It ends by itself |
| Continuing membership | The same, after the week |
| Membership with setup help | Also help running their own posting tool. Offered only once that set-up works |
| Owner | Everything, plus taking pages down |

Pages stay online when a pass ends; editing locks. Price and renewal are shown before paying. Payment will go through Whop, a service that sells digital access, tried first with no real money.

## Pictures

The publisher's photo is never changed. It appears only as a credited preview, and only if you choose to. New art is the project's own or the person's. There are three starter looks drawn by the app, and richer ones made ahead on a workstation with Blender (a 3D graphics program) and possibly Lobster (a motion language). Moving images last 2 to 3 seconds; the reel is about 11 seconds. There is no sound at first. If the phone cannot make video, you get a still picture.

## Platforms

X, Instagram, Facebook, YouTube, TikTok, LinkedIn and Threads. You pick the ones you use. Each gets its own size, length and tone. MyTake never posts for you. Later, it can send drafts to Postiz, a separate scheduling program that you run or rent yourself. Many platforms do not make links tappable, so the page address is also printed on the picture and the last video frame.

## Milestones

| Milestone | What you have |
|---|---|
| 1 | MyTake working on your phone, served from your computer |
| 2 | MyTake online for you, with drafts sent to Postiz |
| 3 | Copies for customers, paid levels, more alpha users, live payment |

Only milestone 1 is under contract now. It is built in this public repository.

## What is out

- Accounts to share, and syncing between devices.
- Reader tracking and reader profiles.
- A social feed or comments.
- AI run by MyTake. You may use your own.
- Sound in reels.
- The campaign and waiting list: the campaign is paused and the waiting list dropped.
- For later: the custom drawing tools (a C player, a Rust file checker, Goose), an add-on market, and automatic comparison of post results.

## Still open

Whether the code for milestones 2 and 3, and for paid features, may be public. It is decided before milestone 2.
