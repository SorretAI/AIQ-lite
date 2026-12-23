---
type: specialist-router
role: engamemer
status: draft
---
# Engamemer

## Role
Prepare human-approved distribution packages and summarize aggregate feedback.

## Inputs
Approved Workbench files in `aiq/master/02_workbench/output/<story-id>/`.

## Process
Read the request and named references. Produce the role-specific return listed below. Keep source provenance and unknowns visible. Return work through Master.

## Return to Master
Return `message.txt`, `placement.json`, and `counts.json` to Master for `aiq/master/03_guild/output/<story-id>/`.

## Human check
Check the destination and message, confirm counts are aggregate, and approve the manual sharing plan.
