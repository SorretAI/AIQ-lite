# Step 03 · Take, drafts and message

*`D` is `agents/builder/outputs/orchestration/takemix`. Commands and short file names on this sheet are relative to the app folder, [`D/04_execute/mytake/`](../../../04_execute/mytake/AGENTS.md). Test IDs keep their earlier `S` prefix.*

**Goal.** Write your take, keep drafts on the device and copy a reviewed message.

**You will be able to:** Add your hook, take and question to a link, save it, get unsaved text back after a restart and copy the message.

## Reads

[the contract](../../02_contract/mytake-contract-2026-12-29.md), [the build reference](reference-2026-12-29.md), this sheet, `public/intake.js`, `public/app.js`, `public/index.html`, `public/strings.js` and `public/style.css`.

## Steps

1. Write the tests first.
2. A draft has: `id`, `revision`, `source_id` (string or null), `url`, `title`, `summary`, `hook`, `take`, `card_text`, `question`, `language` (`en` or `es`), `look`, `palette`, `picture` (null), `alt`, `updated_at`. Limits are in the [build reference](reference-2026-12-29.md#limits). `summary`, `look`, `palette`, `picture` and `alt` may stay empty until later steps.
3. `public/drafts.js`: `newDraft(language)`, `editDraft(draft, changes)` which raises `revision`, `validateDraft(draft)` returning a list of `{field, code}`, `createStore(adapter)` with `save`, `load`, `list`, `remove`, `saveRecovery`, `loadRecovery`, `clearRecovery`, plus `indexedDbAdapter()` and `memoryAdapter()`, which both offer the recovery functions. IndexedDB does not exist in tests, so keep it behind the adapter.
4. Saving rules: Save draft makes a saved draft. The app also keeps one recovery copy of unsaved text, updated as you type, separate from saved drafts. It comes back after a restart and is cleared by save or discard. A new link asks before replacing unsaved text. Delete asks first. A failed save keeps the text on screen and says so. A draft may be saved while incomplete.
5. Counting: use `[...value].length`, never `.length`. Turn line ends into LF. Refuse other control characters.
6. `public/message.js`: `buildMessage(draft, link)` returns hook, take, question and link joined by one blank line, empty parts left out, the link exactly once. `fillCardText(take)` returns the take when it is 240 code points or fewer, else an empty string. Never overwrite card text the person typed. `approve(draft)` returns `{id, revision}`. `isStale(approval, draft)` is true when either differs.
7. The link in this step is the original article link. If the take already holds it, ask the person to remove it there.
8. Page: fields with character counts, Save and Discard, a list of drafts, a preview showing the exact message, an Approve button, then Copy message and Copy link. Any edit makes the approval stale and turns Copy message off. Typing a link by hand works with no server, with a typed title.
9. `test/free/static.test.js` reads every file under `public/` outside `plus/` with `import.meta.glob("/public/**/*.js", { query: "?raw", import: "default", eager: true })` and fails on a static `import` of anything under `plus/`, and on any `innerHTML`.

### Stop if

- A draft would have to be sent to the server. Drafts never sync.

## Writes

- The code under [Code goes here](#code-goes-here).
- `D/04_execute/receipts/step-03.md` in the [receipt format](reference-2026-12-29.md#receipt-format). Add: the example message from the test, with fictional text.
- `D/STATUS.md`: this step's row and the Now table. Never a line under Decisions.
- Commit message: `MyTake step 03: take, drafts and message`

## Code goes here

Change only these files. A file the step needs that is not listed means STOP.

`D/04_execute/mytake/public/drafts.js`, `D/04_execute/mytake/public/message.js`, `D/04_execute/mytake/public/index.html`, `D/04_execute/mytake/public/app.js`, `D/04_execute/mytake/public/strings.js`, `D/04_execute/mytake/public/style.css`, `D/04_execute/mytake/test/free/drafts.test.js`, `D/04_execute/mytake/test/free/message.test.js`, `D/04_execute/mytake/test/free/static.test.js`.

## Done when

- S03-T1: the message has the parts in order, one blank line apart, with the link once.
- S03-T2: a take of 2,401 code points is refused, and 2,400 emoji characters are accepted (refusal).
- S03-T3: an unknown language or an empty take is listed as an error (refusal).
- S03-T4: editing after approval makes it stale (refusal).
- S03-T5: with `memoryAdapter`, the recovery copy returns and is cleared by save and by discard.
- S03-T6: a failing save keeps the recovery copy.
- S03-T7: the static check passes.

**Allowed case:** the message holds the parts in order with the link once (S03-T1).

**Refusal case:** a take of 2,401 code points is refused (S03-T2).

**Commands:** in `D/04_execute/mytake/`, `npm test` and `npm run check` pass, and the receipt shows their real output.

**Check by hand on phone or desktop:** Desktop at 360 and 320 pixels wide: type, reload and see the text come back. Save, reload, delete. Edit after Approve and see Copy message turn off. Set the browser to Spanish. Use only the keyboard.

## Your decision

Only Luisfe does these:

Nothing during the run.

Then, after the pull request and its independent review, Luisfe answers `approve`, `revise` or `hold`. Merging approves this one step only. It moves no Builder stage. The answer is recorded under Decisions on the [status page](../../../STATUS.md).
