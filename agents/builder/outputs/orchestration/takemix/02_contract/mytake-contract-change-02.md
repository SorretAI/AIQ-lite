---
type: contract-change
tool: mytake
decision: approved
---
# MyTake · Contract change 02: "Use this" starts R1

**Luisfe approved the idea in chat on 29 December 2026: "Update contract, build the button, test with one real download of your TikTok".** This page writes it down. It adds to [change 01](mytake-contract-change-01.md) and wins where the two differ. Everything not named here stays.

**What you will be able to do:** paste a TikTok link in MyTake on this computer, press "Use this", and read the transcript, the hook and the main points on the same page.

## What changes

| Now | After |
|---|---|
| "Use this" only shows the pasted text | It also starts R1 when the text holds exactly one TikTok or Instagram link |
| The icon and the review page start R1's commands | The MyTake page does too, through a small helper: `mytake-reel serve` |
| Only the review page listens on this computer | The helper listens too, on `127.0.0.1:8791` only. The network cannot reach it |
| `setup` always adds the icon and the daily clean-up | `setup --programs-only` saves only where the programs are. The full `setup` still needs its own yes |

## Rules

1. The button works only for the signed-in owner, and only when MyTake is opened as `localhost` or `127.0.0.1`. Online the route does not exist.
2. Only the helper decides what counts as a link, by the R1 rules. Text without one link is not stored by the helper and starts nothing.
3. The helper refuses every call from a web page. Only the MyTake server on this computer can call it.
4. One reel at a time. Limits, 7-day deletion and "no sign-in, no way around a block" stay as in change 01. Without the daily clean-up, old originals are deleted when the next reel is taken in.
5. The transcript is shown as text, never run or followed.

## Checks

| Test | Expected |
|---|---|
| Allowed: owner pastes one link, with a fake download | "Working", then transcript, hook and points |
| Refusal: pasted text without a link | "No reel link found"; nothing starts |
| Refusal: signed out, or not the owner | `forbidden`; the helper is not called |
| Refusal: MyTake opened at another address | `not_found`; the helper is not called |
| Refusal: another website calls the helper | 403; nothing starts |
| The helper is not running | The page says so in plain words |
| A second link while one is working | `busy`; the first goes on |

Tests use fakes. Then one real download, of the TikTok Luisfe pasted, is allowed by the same yes.
