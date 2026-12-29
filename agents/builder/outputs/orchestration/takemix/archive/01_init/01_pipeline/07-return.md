# 07 · Resolve defects and return the release decision

**Owner** Architect, T3. **Inputs** Reports 05 and 06, D4 and D5. **Output** Sanitized `07_debug/mytake-final.md` and `07_debug/return-to-master-mytake.md`. Keep raw evidence private.

## Do

1. Classify defects by originating card. Assign the smallest fix through the maintainer, then rerun affected checks and reconfirm the exact candidate.
2. List the revision, proposed public files, remaining gaps, accepted limitations, owner, hosting evidence, credits, license, exact destination and rollback plan.
3. Recommend hold or release. Separate publication, waitlist changes, email and billing decisions.

## Independent checks

- [ ] The staged web candidate and installation video match the tested revision. The proposed Git history contains only approved material.
- [ ] No operator notes, private helpers, lead data, real examples, credentials or placeholder URLs appear in the public package.
- [ ] The maintainer can identify an owner for issues, security reports and future pull requests.

**Return** One decision memo with evidence locations. If anything is unverified, say so.

**Human gate** The maintainer alone may authorize publishing a specific revision to a specific destination. Stop here. Public release is a separate action.
