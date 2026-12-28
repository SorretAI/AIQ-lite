---
type: tool-scope
tool: mytake
revision: 7
decision: approved
approved: 2026-12-28
---
# MyTake · Scope v7

**Changed 28 December 2026.** After approving this scope, Luisfe asked for the full version first, for Luisfe's own use. Later that day Luisfe moved MyTake back into AIQ-Lite, where it is built in public. See [Build order](#build-order), the [decision record](../02_contract/02_decisions/decision-log.md) and the [status page](../STATUS.md).

Approved on 28 December 2026. Earlier that day you chose "Revise or hold" on the v6 contract, and this short scope says what changes. The older specification, walkthrough and contract are replaced by it and kept for history. Nothing had been built then. See the [decision note](../02_contract/02_decisions/v7-00-scope.md).

## The product in a few sentences

You see the original page and its original thumbnail (small preview picture), then make it your own with your take, a new picture, striking graphics and a short moving image where the platform allows it. You share it as a message, an image post, a carousel (a set of images you swipe through) or a reel (a short upright video). Each share leads to a page on AIQueue.net with a short summary, the link to the original article, your take and an invitation to make your own. This is more than a share button, because a visitor can start their own from that page. The app is made for Android phones first and needs no account to share.

## What you asked for

| Topic | What this scope does |
|---|---|
| Share formats | Message, image post, carousel and reel. All four lead to the hosted page (a web page we keep online) |
| Platforms | X, Instagram, Facebook, YouTube, TikTok, LinkedIn and Threads first, each with its own size and voice. You pick which ones you use. Others later |
| Phones first | The $1 week works on the phone alone, with no server or second device |
| Device sync | None. A second device is optional and only for people who want to run Postiz, a separate scheduler, themselves |
| Free use | You add your own take, change the picture and use a starter set of looks and moving images. The original source stays |
| Editing and own pages | Editing the source, and making and steering your own pages, needs the $1 seven-day pass, a later paid level or a short trial |
| Payment | Whop, a service that sells access to digital products, handles payment. It is tested in a sandbox (a practice area with no real money), then goes live |

## Levels

The split between the paid levels was approved with this scope.

| Level | How they get in | What they can do |
|---|---|---|
| Free | No account | Add their own take, a new picture, and a look and moving image from the starter set. Share in all four formats, get a hosted page that keeps the original source, and delete that page from the same phone. Get the right size for each platform (recommended) |
| Pass ($1, seven days) | Sign in through Whop | Everything on the phone: the page editor (edit the source block, create own pages, choose layout and order), all looks and the platform voices. Postiz sending comes with a customer's own installation, not this pass (proposed) |
| Member | Sign in through Whop | The same as Pass, continuing after the week |
| Builder | Sign in through Whop | Member, plus help setting up a second device and its Postiz connection, private code access under written terms, and the right to book hourly coaching. On sale only after the Postiz setup works |
| Owner (you) | Recognized by the server | Everything, without paying, plus taking pages down |

Coaching is optional and charged separately. Publishing your own additions to the code, and a market for add-ons, come after the first release. People who do not pay get something real to enjoy and share, but not much of the code.

## Pictures and motion

- The app shows the original thumbnail and link as a credited preview, so people see what they are responding to.
- The new picture is our own original art or the person's own picture.
- Recommended: do not alter the publisher's photo. Only the copyright owner may authorize [an adaptation](https://www.copyright.gov/circs/circ14.pdf), [fair use](https://www.copyright.gov/fair-use/more-info.html) is decided case by case, and a source link is not permission. This is general information, not legal advice.
- Showing the thumbnail itself also needs a decision for each source. The fallback is the title, site name and link.

**How the striking look is made (architect's recommendation).** Looks are made on a workstation with Lobster (a motion language) and Blender (3D graphics). They ship with the app as finished backgrounds, stills and loops of 2 to 3 seconds. The phone adds the person's words over them. This gives the striking look from the first release without custom drawing programs on the phone. The C player (draws scenes), the Rust gate (checks files) and Goose (desktop tools) come later, when people need to change the motion itself. C++ is still involved, because it sits inside ThorVG, the drawing library the C player uses.

**Moving images.** The hosted page can play an animated WebP (a moving picture file). A phone browser's [normal picture export](https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/toBlob) gives a single frame, so the app needs an added encoder (a part that builds the moving file) or uses a short MP4 video. For chat previews we plan a still picture, because moving previews are unconfirmed.

## What each platform accepts

These facts matter for choosing formats and for people who use Postiz. They were checked on 28 December 2026 in documentation and are untested. "Connected tool" means a separate program that posts to your account for you.

| Platform | Posting by a connected tool to your own account | Best moving format | Catch |
|---|---|---|---|
| [LinkedIn](https://learn.microsoft.com/en-us/linkedin/consumer/integrations/self-serve/share-on-linkedin) | Yes, a personal profile works | GIF or video | Swipe carousels are for ads only by this route, so use several images or a document |
| [Threads](https://developers.facebook.com/documentation/threads/posts.md) | Yes, after adding your account as a tester | MP4 video | A link attachment works only on text posts |
| [X](https://docs.x.com/x-api/getting-started/pricing) | Yes | GIF or MP4. Animated WebP is unconfirmed | X charges a platform fee of $0.015 per post and $0.20 when it contains a link. Up to 4 images |
| [Instagram](https://developers.facebook.com/docs/instagram-platform/content-publishing/) | Yes, with a professional account | Reel video | Still pictures must be JPEG. No link posts |
| [Facebook](https://developers.facebook.com/docs/video-api/guides/reels-publishing) | Pages only, not a personal profile | Reel video | GIF motion is unconfirmed |
| [YouTube](https://developers.google.com/youtube/data/revision_history) | Yes, for video | MP4 video | No public way for an app to post images or carousels. [Links under Shorts](https://support.google.com/youtube/answer/13748639?hl=en) are not clickable |
| [TikTok](https://developers.tiktok.com/docs/en/content-sharing-guidelines) | Hardest | Video | Unaudited apps can only post privately, and the audit rejects tools made only for the owner or their team |

None of the seven is confirmed to animate WebP.

**How posting works.** MyTake does not post for you. Everyone can share through the phone's share menu. People can also use Postiz, a separate open-source scheduler. They run it on a second device (a computer or rented server) that they set up themselves, or pay for its hosted version. MyTake sends it approved drafts only. Postiz is not bundled with MyTake or changed by it.

Checked on 28 December 2026:

- Postiz lists all seven platforms. Its license, AGPL-3.0, requires people who change it and offer it to others to share their changes.
- Running it yourself needs [2 processors, 2 GB of memory and 20 GB of disk](https://docs.postiz.com/self-host/installation/system-requirements). We have not confirmed that a tablet can run it. A tablet can control one running elsewhere.
- The honest catch is that running it yourself means registering your own developer app with each platform. That is why help with setup is offered.
- The [hosted version](https://postiz.com/pricing) costs from $29 a month, with those registrations already done and an API (a connection for other programs) on every plan.
- Run by yourself, [TikTok posts stay private](https://docs.postiz.com/self-host/providers/tiktok) until TikTok audits your app.

**Voice.** From the pass up, each platform gets one short rule sheet for length, tone, format, hashtag use and where the link goes. Your take is reworded to fit each sheet, by you or your own AI. You can edit the result, and the meaning stays the same.

## Second device, optional

Nobody needs this to buy or use the $1 week.

- The phone reaches the second device over Tailscale, a private network between your own devices. It has an [Android app](https://tailscale.com/docs/install/android).
- A private network alone is not enough for posting. [Instagram](https://developers.facebook.com/docs/instagram-platform/content-publishing/) and [Threads](https://developers.facebook.com/documentation/threads/posts.md) fetch your pictures and video from a public address. [TikTok](https://docs.postiz.com/providers/tiktok) needs that too, plus a secure (HTTPS) return address for sign-in.
- [Tailscale Funnel](https://tailscale.com/docs/features/tailscale-funnel) gives a public HTTPS address and may cover this. It is in beta, has speed limits and opens that service to the internet. We have not tested it, and whether each platform accepts its address is unconfirmed.
- We may link to hardware or rented servers of your choice. Every such link is labeled as one we earn from. US guidance says to disclose that [clearly and conspicuously](https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking).
- Amazon requires the sentence ["As an Amazon Associate I earn from qualifying purchases."](https://affiliate-program.amazon.com/help/operating/agreement) Inside an app, its [policies](https://affiliate-program.amazon.com/help/operating/policies) allow links only in an approved app that is free in an app store, with links open without payment. So start with links on a web page.
- Hetzner, a server rental company, has a [referral program](https://www.hetzner.com/legal/referrals) that pays in account credit, not cash, and forbids paid ads with your link. A cash affiliate program is unconfirmed.

## Offers

There are three paid levels: Pass, Member and Builder. Coaching is separate and optional. Amounts and sales steps are kept outside this public repository until launch.

- The price, length and renewal are clear before payment. The $1 pass ends by itself. Longer plans can renew until canceled.
- Each offer needs its own yes. A "no" is always visible.
- No screen shows more than two paid options.
- Help with setup (onboarding) is paid. Where it is offered, and the rules for that, are kept outside this repository.
- Canceling is online and easy. Nothing already published is lost.
- US law requires clear terms, consent and a [simple way to stop recurring charges](https://uscode.house.gov/us/usc/119-162not155/t15/chapter110.html).
- Whop documents [saved payment methods and later charges](https://docs.whop.com/developer/guides/save-payment-methods). Its ready-made follow-up offer with a "no" path is unconfirmed.

## How it fits together

| Part | Where the code lives | What it does |
|---|---|---|
| App, starter looks and guides | This public repository, milestone 1 | Drafts, take, pictures, four formats and sharing |
| Level checks and screens for paid levels built in milestone 1 | This public repository | The page editor, rendered looks and platform voices |
| Hosted service and Postiz connection | Decided before milestone 2 | Pages online and drafts sent to Postiz |
| Customer set-up, the pass check, payment and offers | Decided before milestone 2. Their step sheets are private for now | The paid parts |

The server decides who may edit, because anyone can change code that runs on their own phone. Luisfe chose to move the public code from the Apache-2.0 license to AGPL-3.0, with a paid commercial option. AGPL-3.0 requires people who change the code and offer it to others to share their changes. This approval expected the paid parts to stay in private code. The [move into AIQ-Lite](../02_contract/02_decisions/decision-log.md#open) builds milestone 1 in public and leaves the rest to be decided, including what private code access the Builder level would give. Selling add-ons needs its own later design, covering review of strangers' code, payouts and licenses. Drafts stay on the phone. Only what you approve is published. A free page is removed with a private key kept on that phone. Losing the phone loses that key, and then removal is by request.

## Rules for a page

The summary is short, written in new words, with credit and a visible link to the original. It copies no paragraphs and no altered news photos. The original thumbnail appears only as a credited preview, where we have decided that source allows it. You confirm before publishing and are told that the page is public.

There is one page per take. Every page has a report control. We can take a page down. Publishing limits slow spam. The page carries preview tags, so chats can show a title and a picture.

There are no reader profiles. In the first release you write the summary yourself or paste one from your own AI. This is an assumption listed below.

## Where links work

Dated 28 December 2026, checked in documentation and press, not on a phone.

| Place | What a link does there | Source |
|---|---|---|
| Chats such as WhatsApp | Tappable link with a preview | [WhatsApp link previews](https://developers.facebook.com/documentation/business-messaging/whatsapp/link-previews/) |
| Instagram Stories | Has a link sticker | [Instagram announcement](https://about.instagram.com/blog/announcements/expanding-sharing-links-in-stories-to-everyone) |
| Instagram feed captions and reels | Not tappable unless the poster has a paid Meta plan | [Report on limits](https://www.blotato.com/blog/meta-one-link-limits) |
| Facebook | Reports say many professional accounts and Pages get two link posts a month without paying. The effect on personal profiles is unconfirmed | [Press report](https://alternativeto.net/news/2026/10/you-must-now-pay-a-subscription-to-post-more-than-two-links-a-month-on-your-facebook-page/) |
| TikTok captions | Not tappable | [Report on limits](https://www.blotato.com/blog/meta-one-link-limits) |

So the page address must also be short enough to read and type, appear on the image or the last frame of the reel, and be one tap to copy.

## Services checked

Whop documents one-time plans that expire after a set number of days, [sign-in](https://docs.whop.com/developer/guides/oauth) with a server access check, [signed payment messages](https://docs.whop.com/developer/guides/webhooks.md), a [sandbox](https://docs.whop.com/developer/guides/sandbox.md) (a practice area with no real money) and [plan creation](https://docs.whop.com/api-reference/plans/create-plan.md). A $1 one-time seven-day plan looks possible. It must be proven in the sandbox.

For hosting, Cloudflare is proposed. Vercel's free Hobby plan is for personal or non-commercial use only, under [its terms](https://vercel.com/terms). Payment details are typed only on Whop's pages, never on ours.

## Build order

Changed twice on 28 December 2026. This replaces the earlier stage table. The steps are in the [plan](../03_resolve/mytake-plan.md#order-and-dependencies).

1. **Milestone 1.** The app on your phone, built in this public repository in small steps. Luisfe is the only alpha user.
2. **Milestone 2.** Online for Luisfe, with Postiz drafts. Whether this code may be public is decided first.
3. **Milestone 3.** Ready for a customer who picks help with setup, payments tried with no real money and then live, and more people invited after debugging.

The earlier order built the full version in separate private code and exported a free app afterwards. The app is now built in public, so there is no export step.

How the server recognizes you as owner is set in the [contract](../02_contract/mytake-contract.md).

**After the first release:** the C player, Rust gate, Goose, the add-on market, MoA (a helper for post results) and MAB (automatic comparison of versions). The v6 design for the drawing tools is kept.

## Earlier decisions this changes

Each 00 number is one of your earlier choices, listed in the [v6 recommendations](mytake-tool-spec-v6.md#recommendations). Each N number is a new choice the v6 contract proposed, listed in the [v6 scope check](../02_contract/mytake-scope-check.md#what-this-contract-adds).

| Earlier choice | What changes |
|---|---|
| [00.1 Public self-service](../02_contract/02_decisions/v6-00-1.md) | Narrower. It promised a campaign anyone can rebuild without paying. The paid parts are now kept out of the public repository |
| 00.2 Paid help | $1 now buys the pass, not help with one problem |
| 00.3 Who does the work | OpenCode, a coding tool on the owner's computer, writes the first code draft of each stage. Opus stays architect, Sonnet helpers check and prepare the pull request, and Luisfe reviews it |
| 00.5 Renderer tests, and the graphics tools | Lobster and Blender are now used from the start on the workstation. The C player, Rust gate and Goose come after the first release (recommended) |
| 00.6 Campaign outputs | Campaign paused until the share loop works (recommended) |
| 00.7 What leaves the phone | Approved page content now also leaves the phone when you publish |
| 00.8 First experiment | To be redefined around page visits and new takes started. That also reopens the earlier rule (N7) that visits to personal pages are never counted |
| 00.9 MoA and MAB | Still later |
| N1 No sound in reels | Kept |
| N6 No paid extras, and N12 offer text | The extras are now the paid levels above. The old offer text no longer applies. The campaign form in N12 waits with the campaign |
| [v6 sending rule](mytake-blueprint-v6.md): the app never posts for you | Kept for MyTake itself. Postiz posts after you approve |
| N11 No counted links at first | The hosted page is now in the first release. Counting stays off until reviewed |
| [D1 Free creative experience](../02_contract/02_decisions/00-d1.md) | It covered creating, reviewing and sharing five formats free. Sharing stays free. Editing the source and own pages need the pass |
| [D4 Public resources and paid help](../02_contract/02_decisions/00-d4.md) | The pass and paid levels replace paid help and its extras. The free app stays public, but the paid parts are private |
| [D7 Creative formats](../02_contract/02_decisions/00-d7.md) | Message, card, carousel, reel and landing page become four formats (the card is the image post) plus the hosted page |
| [Waitlist invitation](walkthrough.md#12--the-invitation) | Replaced by "make your own take" on the page. Waitlist dropped (recommended) |

## Assumptions, approved 28 December 2026

Luisfe chose "Yes to all", which covered every row. A row about the order of two build stages was removed when the build order changed.

| Assumption | Approved answer |
|---|---|
| After the week, pages stay online and editing locks | Yes |
| In the first release, you supply the summary, not our service | Yes |
| The publisher's photo stays unaltered | Yes |
| Free users get correct sizes, while the pass adds platform voices and all looks | Yes |
| The C player, Rust gate and Goose wait | Yes |
| The campaign is paused | Yes |
| The waitlist is dropped | Yes |
| The $1 pass ends by itself, while longer plans renew until canceled | Yes |

This approval let us write the [stage 1 contract](../02_contract/mytake-stage-1-contract.md) and its OpenCode prompt, which are now replaced by the [build contract](../02_contract/mytake-contract.md). It does not authorize building, hosting, spending or a live Whop connection.
