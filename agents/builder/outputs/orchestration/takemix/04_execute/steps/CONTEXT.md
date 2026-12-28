# Step sheets

One sheet per step of stage 04 Execute. The [order and dependencies](../../03_resolve/mytake-plan.md#order-and-dependencies) are in the plan, the [contract](../../02_contract/mytake-contract.md) wins over a sheet, and status is only on the [status page](../../STATUS.md).

Every sheet has the same six parts: **Reads**, **Steps**, **Writes**, **Code goes here**, **Done when** and **Your decision**. The code is in [`../mytake/`](../mytake/AGENTS.md) and each step leaves a receipt in `../receipts/`.

| Milestone | Sheets |
|---|---|
| 1 | [00](00-workspace.md), [01](01-sign-in.md), [02](02-capture.md), [03](03-take.md), [04](04-phone.md), [05](05-pictures.md), [06](06-workstation-looks.md), [07](07-motion.md), [08](08-page-editor.md), [09](09-platforms.md) |
| 2 | [10](10-online.md), [11](11-postiz.md) |
| 3 | Steps 12 to 15, private sheets, not in this repository |

**Builder stages.** A step is work of stage 04 Execute. Its tests and checks feed 05 Test, the online and live parts 06 Run, and fixes 07 Debug.
