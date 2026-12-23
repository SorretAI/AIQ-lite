# 08 · Start Google Play testing

**Owner** Architect, T3, then lead builder on separate approval. **Inputs** Approved PWA revision, first visitor evidence and phone test results. **Output** Private Play test proposal and staged build plan.

## Do

1. When the first visitors arrive, record an aggregate count or direct user report. No minimum audience threshold. Identify the maintainer's testing account and an appropriate [Play test track](https://support.google.com/googleplay/android-developer/answer/9845334?hl=en).
2. Compare packaging the existing web app against a native Android share target. Test incoming links, offline editing, return from chooser, updates and browser draft continuity. Select the smallest option that satisfies the approved behavior.
3. Route the chosen approach through Contract, Resolve, Execute, Test and a separately authorized Play rehearsal. Confirm app identity, signing owner, privacy disclosures, tester opt-in, feedback and rollback first.

## Independent checks

- [ ] The public browser install stays available. A user who declines testing loses no functionality.
- [ ] No waitlist participant enters a test track automatically. The invitation explains the required account and what happens to existing drafts.
- [ ] Validate the candidate with synthetic content. Confirm signing material, internal URLs and member credentials stay out of public files.

**Return** Test-track recommendation, evidence of any missing capabilities, revision and exact owner actions for review.

**Human gate** Luis approves packaging, tester invitations and any store submission separately. A visitor count triggers planning only.
