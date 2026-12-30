# Step sheets

One sheet per step of 04_execute. The [order and dependencies](../../03_resolve/mytake-plan.md#order-and-dependencies) are in the plan, the [contract](../../02_contract/mytake-contract.md) wins over a sheet and over the [build reference](reference.md) (routes, data tables, commands, receipt), and status is only on the [status page](../../STATUS.md).

Every sheet has the same six parts: **Reads**, **Steps**, **Writes**, **Code goes here**, **Done when** and **Your decision**. The code is in [`../mytake/`](../mytake/AGENTS.md) and each step leaves a receipt in `../receipts/`.

| Milestone | Sheets |
|---|---|
| Built | [00](00-workspace.md), [01](01-sign-in.md), [02](02-share-in.md) |
| Reels first, [change 01](../../02_contract/mytake-contract-change-01.md) | [R1](r1-take-in.md), [R1b](r1b-use-this.md), [R1c](r1c-any-link.md). R2 to R5 not written yet |
| 1, article to page | Steps 03 to 08 not written yet |
| 2, picture to video (step 12) | Not written yet |

New sheets are written one at a time, after the contract is approved. The earlier sheets 02 to 11 no longer match and are [archived](../../archive/CONTEXT.md). Parts of them are worth reusing; the [plan](../../03_resolve/mytake-plan.md#order-and-dependencies) says which.

**Builder folders.** A step is work of 04_execute. Its tests and checks feed 05_test, the online and live parts 06_run, and fixes 07_debug.
