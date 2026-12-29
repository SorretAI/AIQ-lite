---
type: build-contract
tool: mytake
revision: 7
stage: 1
decision: replaced
---
# MyTake · Stage 1: the free share app

**Replaced on 28 December 2026 by the [build contract](mytake-contract-long-2026-12-28.md). Do not run.** The text is kept as history.

**For human review.** This follows [scope v7](../01_init/mytake-scope-v7.md). Nothing is built. It also serves as the Resolve plan for stage 1.

**Promise.** On an Android phone, with no account and no server, a person takes an article link, writes their take, picks a striking look or their own picture, and shares a message, an image post or a three-card carousel.

## Honest limits

- The shared link is the original article link. Our hosted page arrives in stage 2.
- The original thumbnail can't be read without a server, so stage 1 shows the title, site name and link.
- Reels are stage 3. Platform sizes and voices are stage 4. Nothing is paid.
- Code draws the starter looks in this first draft. Lobster and Blender looks later replace or join them as picture files in the same folder, with no change to the app code.
- The link printed on a picture is shortened text. It is not a new short link and can't be tapped.

## A short paper walkthrough

All of this is fictional. The link is `https://news.example.org/library-hours` and the title is "Library may open until 9 pm".

| Field | English | Spanish |
|---|---|---|
| Hook | Would you go after work? | ¿Irías después del trabajo? |
| Take | I would. Evenings are the only time I have. | Yo sí. Solo tengo libres las tardes. |
| Question | Which evening suits you? | ¿Qué tarde te conviene? |

**Success.** Ana pastes the link, writes the English take, picks the Clock look and previews three cards. Ana approves and taps Share. The phone's share menu opens. The app says "Shared to an app (delivery unknown)". Luis does the same in Spanish, and his cards say "Mi opinión".

**Refusal.** Ana pastes `http://192.168.1.5/story`. The app says the address is private and can't be shared. The typed text stays on screen.

## 1. Runtime and toolchain

Plain HTML, CSS and JavaScript modules. No build step, no runtime dependencies and no outside requests of any kind. It is an installable web app for the latest stable Chrome on Android. Logic tests use Node's built-in test runner on Node 20 or newer. A `package.json` only marks the files as modules and lists no packages. The code is Apache-2.0.

## 2. Single responsibility and transformation

One link and the person's own words become a reviewed message and reviewed pictures. The app never fetches the article, rewrites the words, posts for the person or counts anything.

## 3. Input and output contract

### Draft record

Lengths count Unicode code points (one per character or emoji symbol). Text is shown as text, never as HTML.

| Field | Rule |
|---|---|
| `id` | Text that identifies the draft |
| `revision` | Positive whole number, raised by every edit |
| `url` | 1 to 2,048, http or https, public host |
| `title` | 0 to 200 |
| `hook` | 0 to 120 |
| `take` | 1 to 2,400 |
| `card_text` | 1 to 240. Filled from the take when it fits, otherwise the person writes it |
| `question` | 0 to 120 |
| `language` | `en` or `es` |
| `look` | A look id |
| `palette` | A palette id of that look |
| `picture` | Empty (`null`) or the redrawn copy of the person's own image, never the original file |
| `alt` | 1 to 240, a text description of the picture |
| `updated_at` | Time of the last edit |

A draft may be saved while incomplete. Export needs every rule above to pass, and pictures also need a hook.

**Addresses.** Refuse credentials in the address, localhost, single-word and local names, and private or reserved IP addresses. Keep the confirmed text exactly and do not remove tracking or follow redirects. Warn when a query key contains `token`, `sig`, `signature`, `key`, `auth`, `session` or `password`, or starts with `x-amz-`, ignoring case. A syntax check does not prove the page exists.

### Capture

The person pastes, or uses the Android share sheet. The share arrives as a POST (a hidden form send) that only the service worker (the app's offline helper) handles. Nothing shared goes into an address, cache or log. The worker holds it in memory until the app takes it. If it is lost, the app asks the person to paste.

If the worker is missing, a static host would receive the post. So the share target is registered only together with a passing test, and paste always works. Limits are 32 KiB per request and 8,192 code points of combined text. Refuse repeated keys, unknown fields, files and invalid text.

With no link, paste stays editable. With one, the app fills it in. With several, the person chooses. Never read the clipboard without a tap. A new share never replaces an unsaved draft without asking.

### Saving

Save draft makes a saved draft. The app also keeps one recovery copy of unsaved text on the phone, updated as you type, separate from saved drafts. It comes back after a restart and is cleared when you save or discard. A new share asks before replacing it.

Both use IndexedDB (storage inside the browser). A failed save keeps the text on screen and says so. Delete asks first.

### Message

The hook, take, question and link, joined by one blank line. Empty parts are left out. The link appears exactly as confirmed and once.

### Pictures

Each picture is a 1080 by 1350 PNG with the label "My take" or "Mi opinión". The site name is the host without `www.`.

| Format | Content |
|---|---|
| Image post | Hook, card text, site name and short link text |
| Carousel, exactly three | Card 1: hook. Card 2: card text. Card 3: the question or an invitation to read the original, plus site name and link text |

The margin is 72 pixels and text contrast is at least 4.5 to 1. Text wraps, then shrinks to no less than 40 pixels. Otherwise the app says it doesn't fit and blocks export.

**Looks.** Three starter looks, each with two palettes and a clearly different picture: Clock (large hands and long shadows), Paper city (layered cut paper) and Neon grid (perspective grid and glow). Each is a folder `looks/<id>/look.json` plus either a drawing function name or `background.webp`. They use bold depth, light and scale. The same input gives the same picture. A short list file names the folders.

**Own picture.** PNG or JPEG, at most 5 MiB and 16 megapixels, checked by file signature (the first bytes) and redrawn so location data is removed. The draft stores only the redrawn picture, never the original file. SVG and other files are refused. The person confirms they may use it.

## 4. Interface, configuration and failure semantics

There is no configuration and no setting that turns on a network route.

**Review and share.** The preview shows exactly what goes out. Any edit makes the approval stale. Share uses the phone's share menu with files when `navigator.canShare` allows it. Otherwise the person saves the pictures and copies the message. Separate Copy message and Copy link buttons exist because some apps drop text sent with pictures. A Copy picture description button sits next to Copy message and copies `alt`, since share menus usually drop it. A canceled share is never called sent.

The state is one of: Saved, Copied, Shared to an app (delivery unknown), Canceled or Failed.

## 5. Edge cases and constraints

- **Language and access.** English and Spanish, keyboard use, visible focus, 320 pixels wide, 200 percent zoom, reduced motion, labels and contrast.
- **Offline.** Works after the first load. An update never deletes drafts.
- **Privacy.** Fictional content in the repository. No analytics, accounts or remote fonts.

## 6. Reference implementation

All files sit under `../04_execute/mytake/`. Nothing else may change, except the review note `../04_execute/stage-1-review.md`.

| Path | Holds |
|---|---|
| `CONTEXT.md`, `package.json` | How to run and test. The module marker |
| `web/` | `index.html`, `style.css`, `app.js`, `intake.js`, `drafts.js`, `message.js`, `cards.js`, `looks.js`, `share.js`, `strings.js`, `sw.js`, `manifest.webmanifest`, icons and `looks/` |
| `tests/` | Node tests |

Four slices in order, each one commit, then one commit for the review note:

1. Capture, validation and drafts.
2. Message and review.
3. Looks and cards.
4. Share, install and offline.

Stop on a rule that conflicts with the code, or after three failed tries at one slice. Rollback is deleting the branch before merge, or reverting its commits after.

## 7. Verification and definition of done

Node runs by itself. Browser means desktop Chrome at phone width. Phone means by hand on Android. None has been run.

| ID | Observable result | Node | Browser | Phone |
|---|---|---|---|---|
| S1-01 | Zero, one and several links are handled as written | Yes | Yes | |
| S1-02 | Length limits count code points, and a too long take is refused | Yes | | |
| S1-03 | Private, local, reserved and credential addresses are refused, and the listed query keys give a warning | Yes | Yes | |
| S1-04 | A share fills the editor. A bad share is refused. No shared text reaches an address, cache or log | Yes | Yes | Yes |
| S1-05 | A new share asks before replacing an unsaved draft or the recovery copy, also after the share reloads the page | Yes | Yes | |
| S1-06 | Only Save makes a saved draft. The recovery copy returns after a restart and is cleared by save or discard. A failed save keeps the text. Delete asks | Yes | Yes | |
| S1-07 | The message has the parts in order and the link once | Yes | | |
| S1-08 | An edit makes the approval stale and blocks sharing | Yes | Yes | |
| S1-09 | Text wraps and shrinks, too much text blocks export, palettes pass contrast | Yes | Yes | |
| S1-10 | One or three cards at 1080 by 1350, labeled, and the same input looks the same | Yes | Yes | |
| S1-11a | A picture of the wrong type or size, or an SVG, is refused | Yes | Yes | |
| S1-11b | The redrawn picture carries no location data | | Yes | |
| S1-12 | Files are shared or saved, all three copy buttons work (message, link, picture description), a cancel is not "sent" | Yes | Yes | Yes |
| S1-13 | No outside address in the code, no request leaves the app after load, offline works (also at `./?shared=1`), an update keeps drafts, the app installs | Yes | Yes | Yes |
| S1-14 | English and Spanish, keyboard, 320 pixels, 200 percent zoom and reduced motion | | Yes | Yes |

**Phone test.** Chrome allows install and share features only on a secure address. `localhost` counts as one. So use a USB cable with [port forwarding](https://developer.chrome.com/docs/devtools/remote-debugging/local-server), for example `adb reverse tcp:8080 tcp:8080`. This needs Luisfe's yes at that time. There is no hosting.

**Unconfirmed.** Android lists an app in the share menu only once it is [installed](https://developer.chrome.com/docs/capabilities/web-apis/web-share-target). Whether a full install works from a forwarded local address is not confirmed. If Chrome only adds a shortcut, the share menu entry in S1-04 is a named exclusion until stage 2, and paste is used.

**Done.** Tests pass or are named exclusions, and Luisfe tries it on a phone.

## Human check

Reply with one:

- **Approve.** This allows running the [OpenCode prompt](../03_resolve/mytake-stage-1-opencode-prompt.md) once. OpenCode pushes a branch. Claude opens the pull request afterwards. The decision is recorded here and reaches `master` before the run.
- **Revise**, and name the section.
- **Hold.**
