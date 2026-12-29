---
type: blueprint
tool: mytake
decision: pending
---
# MyTake · Blueprint

Revised on 29 December 2026 with the search for other angles, the truth check, more media services and your own tools. It waits for your answer with the contract.

## What it is

MyTake is a remix machine. You see a story or a reel, tap Share, and MyTake helps you turn it into your version. It finds who else reports it and other angles, takes your view, makes a new picture or video, and puts it on your own short web page that brings people to MyTake and AIQ-Lite. The source is always credited and linked.

It does not post for you, does not invent your opinion and does not decide what is true.

## Who it is for

You, Luisfe, as the only user at first. Later, customers and invited users, each with their own logins or keys.

## Flow 1: an article

1. You swipe to your news feed and tap Share on a story, for example about a library that gets a robot dog.
2. MyTake is in the share list, like WhatsApp or Facebook. You tap it.
3. You see the link, title, site and the publisher's photo as reference. The photo itself is not published or altered.
4. MyTake reads the page and writes the gist in a few lines. If the site blocks it or asks for payment, you paste the text.
5. MyTake turns the story into search words. Your computer runs the searches and finds other reports, background, other angles, and pictures or footage.
6. You see who else reports it, what supports or contradicts it, and the links. If nobody else does, it says "not confirmed". It never says "fake".
7. You get 3 to 5 angle ideas. Pick one, change it, or write your own: what you like, what you dislike, what you would change, any comment. Type it or use the phone's voice typing.
8. An AI drafts the page text and the caption from the gist, your angle and "My style": your saved tone, look, and what you always or never do. You edit the draft.
9. A new picture is made from words about the story and your angle, first with Cloudflare through your image tool. Change the words, try again, use your own picture, or copy the prompt into ChatGPT or another app and bring the result back.
10. You preview the page and say yes. It goes online on AIQueue.net.
11. You tap Share. The caption and page link go to the app you pick. You press send there.
12. Visitors read the gist and your take, can open the source, and see a short section about MyTake and AIQ-Lite, "Powered by AIQ". There are at least two versions of that section, and a simple counts screen only you see shows which gets more taps. Its button opens the public AIQ-Lite repository page until you pick another.

## Flow 2: a reel

1. In TikTok or Instagram you tap Share and pick MyTake.
2. The phone hands over a link. Your computer downloads the video with yt-dlp (a command-line downloader) and turns the speech into text.
3. You see the concept: the hook (opening line), the points and how it is built. The same search shows other reports of what the reel claims, other angles, and footage you may reuse.
4. You add your angle. An AI writes a new script and scenes. You edit them.
5. Your computer makes a new vertical video with words on screen, from new pictures, moving graphics drawn by code (Lobster and C++ libraries) and reusable footage with credit.
6. Later, a picture can become a moving shot through an AI service.
7. You can edit the script, scenes and cover picture and remake it.
8. You preview, publish the page and share.

No footage from the shared reel goes in your new video. It uses only the idea, with credit. Downloaded originals are deleted after 7 days.

## Real people

Stories about real people are fine: names, and real photos or footage whose license allows reuse, with credit. One limit is the architect's, not yours: AI pictures of a real person are clearly drawn, like a cartoon, and labeled. A realistic one would show a scene that never happened, and nobody published that. Approving the contract accepts this limit.

## Where things run

- **Online:** the app, your pages and the counts, on Cloudflare.
- **Your computer:** a small helper that runs your own tools for searching, pictures, the browser and video. It must be on for those. It can move to a rented server later. It only asks for work, so no port is opened.
- **Your tools stay private.** The public app only describes what it sends and gets back.

## Which AI writes

- A text model on Cloudflare, by default.
- Or you copy a prompt into your AI app and paste the answer back.
- Or your own paid subscription (Claude, ChatGPT, Grok or another), through that company's own program on your computer, for your own use, once its terms are checked (step 05). It writes and rewrites text, scripts and picture prompts. If its program can make pictures too, it joins the picture services.

## Which service makes pictures and videos

1. Cloudflare, within its free allowance.
2. Other services chosen for cost: Hugging Face, MuAPI or fal.ai. They stay off until you choose one and set a daily limit.
3. Your own media machine: much like FreeFlow Studio, MyTake starts a rented GPU with an image and ComfyUI workflow you prepared in Kaggle, runs it without a screen, and turns it off again. SwarmUI and Pinokio are the other options. This still has to be built.

## Milestones

| Milestone | What you have | Steps |
|---|---|---|
| 1 | An article becomes a live page with other angles and a truth check, shared from your phone | 02 to 08 |
| 2 | A reel becomes your own new video and page | 09 to 12 |
| 3 | More services, your own media machine, then grow and sell | 13 to 15 |

The first new step is a test: what your phone really sends when you tap Share. Nobody has checked that yet.

## Levels, for later

A free level, a $1 seven-day pass and higher levels stay planned. Offer terms are kept privately and need your approval. Pages stay online when a pass ends; editing locks.

## What is out

- Posting by itself.
- Verdicts such as "true" or "fake".
- Realistic AI pictures, videos or voices of real people (architect's limit).
- Sharing your AI login with anyone.
- Getting past paywalls or website blocks.
- Reader profiles, a social feed or comments.
- Paid AI use without your yes.
- An iPhone share list entry. A Shortcut (a small iPhone automation) comes later.

## Known risk

The terms of TikTok and Instagram likely forbid such downloads. Luisfe chose yt-dlp or similar for fetching. Whether platforms allow it is not verified. The reel flow is not offered to customers until decided.

## Still open

- May the code for reels and paid features be public? Decided before step 09; it is not published until then.
- Which paid service comes first, and with what daily limit? Before step 12.
