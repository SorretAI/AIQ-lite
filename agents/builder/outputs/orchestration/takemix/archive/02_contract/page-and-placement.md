---
type: contract-annex
revision: 5
---
# Generate a page and learn where a link traveled

**History.** Revision 5, replaced by scope v7 and the [build contract](mytake-contract-long-2026-12-28.md). Do not build from it.

[Parent contract](takemix-contract.md) · [Worked example](../01_init/walkthrough.md)

## 04c3 · Page generator

**Input** — A reviewed page projection containing only language, selected hook, personal take, optional question, source label and exact URL, verification label, optional public byline, and ordered approved media with credit, alt text and captions. Show every public field. Exclude private notes, alternate angles, audience labels, history and membership data.

**Render** — Use semantic HTML, vanilla CSS and local SVG. The reading order is headline, clearly labeled opinion, source link, supporting media or transcript, optional question and **Make my own take**. Use one column on the phone, comfortable line length on wider screens, meaningful link labels, keyboard focus and reduced motion. Never insert incoming HTML, active embeds or third-party pixels. Escape text, attributes and URL contexts. The source must work without JavaScript and use a no-referrer policy. Keep query parameters out of page metadata.

**Output** — Under a fresh `page/<revision>/` export, write `index.html`, `style.css`, referenced local `assets/` only, plus a separate private `page.md` manifest outside the public folder. The manifest records file order, sizes, fingerprints, language, parent revision, selected CTA and preview decision. Reject missing media and paths outside the export. A plain static page makes zero analytics calls. Only a counted host may add the reviewed same-origin event handler. Show the resulting page in its final form before enabling it. Local preview uses the same rendered files. Never share a file path or loopback URL.

**Human check** — Compare post and page in both languages. Verify the exact claim and CTA match. Test with images and JavaScript unavailable. Choose keep local, export, or approve public hosting of this revision.

## 04c4 · One destination, one placement

Use an optional separate service on an approved HTTPS origin. Resolve chooses its deployment, access controls, retention and abuse limits before any live use. A configured URL alone authorizes nothing. Start with a local fake. Public pages are accessible to anyone with the link, including after forwarding. Warn before upload, especially for group messages.

1. Create a private local `placement.json` for one story revision and intended channel. Required fields are `placement_id`, `story_id`, `revision`, `channel`, `format`, `language`, `angle`, `status`, `counting` and `updated_at`. Keep intended and actual destinations distinct. Local optional fields include a friendly group alias, audience, page ID, verified page URL, post ID or permalink, evidence type and confirmation time. Never infer the app or people from the share API.
2. Offer group, direct, Facebook, Instagram, X, LinkedIn, Threads, YouTube or other as **intentions**. Show the proposed message and attachment support. If the channel cannot carry a tappable link, provide a separate reviewed text line and mark link delivery unknown until checked. An address printed into an image does not establish a working link.
3. For a page, choose counting off or on. Show public content and measurement notice before approval. The owner submits the frozen projection, count mode and an opaque idempotency key once. On success return a page version and a distinct opaque placement link `/p/<code>`. Use 128 random bits encoded as 26 lowercase Crockford base32 characters (zero-padded on the left), without account, channel, group or source data. Route to the approved immutable page only. Keep the opaque code separate from the local group alias. Accept no redirect target from a query. Codes are public references and confer no management access.
4. Verify the final address, language, revision and source with an owner-only preview that does not increment public counters. Only then add it to the outgoing preview. A change to the measurement setting requires a separately reviewed placement. An uncertain response requires checking the same request key. A matching replay returns the same result. A different body with that key is a conflict. Never mint a second live link by accident.
5. The human reviews and shares. Record `prepared`, `copied`, `handed_off`, `canceled`, `failed` or `unknown` as observed. The author may later mark `reported_sent` or supply a post ID or permalink as `reference_recorded`. Only a separately checked platform result may be labeled verified. Store that observation with its date and evidence type. Show actual evidence beside the status. A private group may have no public URL. Preserve earlier observations with UTC times.
6. A new channel, repost or changed content gets a new placement. Withdrawal requires the owner and confirmation. Retire its code, disable new counts, return a gone page and explain that copies already shared elsewhere may remain. Local draft deletion and link withdrawal are different operations.

## 04c5 · Measurement contract

**My Takes** shows the format, intended destination, strongest available posting evidence and time for each placement. Display aggregate opens and source clicks for the selected interval when enabled. Keep a platform-reported number separate with its source. Show **Unavailable** for unmeasured activity. Offer withdrawal from the owner view. A direct share remains useful with every counter off.

For example, a message copied for friends shows **Copied · counts unavailable**. A confirmed group post may show **Marked sent · 2 opens · 0 source clicks**. A separate link used in a reel can show **Post link saved · 2 opens · 1 source click**. Counts describe the link even if forwarded. They cannot prove who saw the post.

No cross-post trends, conversion funnels, platform connections or reader profiles at launch. The [early waitlist invitation](access-and-offer.md) can ask about future analytics. Never embed an enrollment code or sales pitch in a tracked link or story page.

| Question | Evidence | Display |
|---|---|---|
| Where did I share this? | Local intention, separately recorded actual channel, timestamp and optional confirmed reference | Intended, handed off, reported sent or reference recorded |
| Did the placement link receive traffic? | Count a successful, top-level public GET of an active counted `/p/<code>` that serves the page | Link opens. Reloads, forwarding and preview bots may contribute |
| Did someone click through to the original? | Count an explicit pointer or keyboard activation of **Read the original** on the loaded page | Source clicks. This says nothing about reading time |
| Did the social platform report clicks on the post? | A person enters an aggregate count with the platform's metric name, placement and interval | Platform clicks, shown separately. Otherwise unavailable |

**Counting is off by default.** A plain share or static export has no counter. For a counted placement, show notice and honor applicable reader choices. Serve the original source link directly even on failure. With counting permitted, emit a same-origin minimal activation event on deliberate source activation. Exclude previews, page initialization, HEAD, prefetch where identifiable, reload-only script runs and automated QA from the click measure. Never block navigation to await a count. Label gaps if scripts or measurement are unavailable. A public event can be spoofed. Treat results as approximate.

| Proposed service interface | Success | Refusal and retry |
|---|---|---|
| Owner creates a placement with `POST /placements` | 201 with code, version and HTTPS URL. Exact replay returns 200 | 400 malformed, 403 unauthorized, 409 conflicting request. Reconcile timeouts through owner-only `POST /placements/lookup` with the same request key. Return the existing receipt or an unresolved status |
| `GET /p/<code>` | 200 for an active page. Increment one permitted open per eligible response | 404 unknown, 410 withdrawn. No effect on those or on HEAD |
| `POST /p/<code>/events` with only `kind=source_click` and a random per-action `event_id` | 204. A duplicate ID for that placement within 24 h is a no-op | Reject invalid, cross-origin, disabled or withdrawn input. Bound body to 1 KiB. No client retry on uncertainty |
| Owner reads `GET /placements/<code>/counts` with UTC `start` and `end` day boundaries | 200 with aggregate snapshot, interval and coverage | Missing rights, offline, disabled, incomplete or expired → unavailable or partial, never a fabricated zero |
| Owner withdraws via `DELETE /placements/<code>` | 204. Repeat is safe. No code reuse | No change on failed authorization. Recheck state after uncertain responses |

Keep request keys private. Require independent owner authorization on creation, lookup, reporting and withdrawal. Accept only approved origins and bounded immutable bundles. Apply quotas, validate asset types and isolate published content. Choose exact owner authentication and host limits at Resolve. Hold live hosting until independently checked.

Store aggregates by code, UTC day and event type. Proposed retention is 30 days for counts, 24 hours for duplicate suppression, and only while authorized for published assets. Remove obsolete identifiers on expiry. No reader profiles, cookies, tracking pixels, stored IPs, user agents, contact fields, full referrers or per-recipient links. Verify hosting logs meet the same rule before activation. Keep membership data entirely separate. On withdrawal stop counting and delete hosted aggregates and assets under the reviewed policy.

`counts.json` includes the local placement reference, inclusive UTC start, exclusive end, observation timestamp, coverage, opens, source clicks and separately sourced platform clicks. Use integers ≥ 0 or null. Return **yes** for at least one observed event, **none recorded** only for a complete measured window with zero, and **unknown** otherwise. A partial positive is a lower bound. Display the last refresh time on cached results. Replace overlapping snapshots, never add cumulative snapshots together.

**Human check** — Give two placements of the same page different codes. Open A twice, activate the source once, replay that event, and leave B untouched. Expect A = 2 opens and 1 source click, B = 0 and 0 with complete coverage. Withdraw B, then expect unavailable. A handoff alone changes neither counter.
