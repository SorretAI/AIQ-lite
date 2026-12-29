# Step 01 review record

Recorded from the independent review of step 01. The person writing this file did not run these checks again.

| Field | Record |
|---|---|
| Reviewer | An independent reviewer, not the writer of the step |
| Commit reviewed | `d2c4b4c` of the private build, before the move here |
| Date and step | 28 December 2026, step 01 |
| Allowed case | Sign in with the right key: 200 |
| Refusal case | Signed out, a `/plus/` file: 403 |
| Tests | 12 and 10 tests passed |
| Result | Pass. No bypass found. Two findings are in the [bug list](../../07_debug/bugs.md): B002 (the login limit does not hold for parallel requests) and B003 (small sign-in controls) |
| Unverified | Phone, online use and whether `CF-Connecting-IP` can be trusted online |
| Next | Step 02 fixes B002 and B003 first |
| Human decision | Pending (Luisfe: `approve`, `revise` or `hold`) |

[Step 01 receipt](step-01.md) · [Status](../../STATUS.md)
