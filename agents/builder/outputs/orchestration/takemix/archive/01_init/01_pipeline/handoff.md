# Rules for a single Builder handoff

**Coordinator** fills the blanks and supplies the selected card and its inputs. Send the assignment to one recipient at a time. Attach the actual applicable local instructions privately. Exclude credentials and personal records. A recipient who lacks a required input reports the gap.

```text
TASK       One card ID and one deliverable
TIER       T1 bounded inspection | T2 build or verification | T3 architecture
AUTHORITY  Named recipient, writer or read-only reviewer, repository, allowed paths
INPUT      Prior approved revision, decision record, card and source paths
INSTRUCTIONS  Current operator rules in full, plus the selected card
DONE       Card checks and named evidence
RETURN     Deliverable path, revision, observed results, gaps, suggested decision
```

**Writer** works only on the selected card. The allowed path is relative to this repository. A named output is a proposal for a later assignment. Write only after the coordinator has authorized that stage. Never modify a reference repository, overwrite prior evidence, access secrets, call a provider, deploy, publish or send messages on the strength of this packet.

**Reviewer** independently tests the named checks. Use temporary fixtures for tests. Return findings to the coordinator. Never fix the writer's files or delegate onward. Report a missing test as unverified. A passing exit code alone does not prove the output is correct.

**Coordinator** keeps decisions and evidence in a private review record. Record the actual human response and date against the exact revision. If rejected, return the smallest failing example to its owner. Recheck any downstream result that depended on the change. Silence is a hold.

```text
Card / revision / date     __________________________
Writer / reviewer          __________________________
Input and output paths     __________________________
Checks and actual results  __________________________
Unverified or blocked      __________________________
Human decision and reason  HOLD | REVISE | APPROVE
Next authorized card       none until explicitly assigned
```

For coordinator records, use the card ID as the key. Keep one working copy of the app in the approved public paths. Stage reports point to that revision. They never carry a second runtime copy.
