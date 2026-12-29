**The [v6 contract](../../02_contract/mytake-contract-v6.md) and its [scope check](../../02_contract/mytake-scope-check.md) are replaced by [scope v7](../mytake-scope-v7.md) and kept for history. The current one is the [build contract](../../02_contract/mytake-contract-long-2026-12-28.md). The text below describes the v5 contract, kept as a reference.**

# 02 · Specify observable behavior

**Owner** Architect, T3. **Inputs** Approved 00 and 01, [tool spec](../takemix-tool-spec.md). **Output** [MyTake contract](../../02_contract/takemix-contract.md) and [test matrix](../../02_contract/acceptance.md) for decision 02.

## Do

1. Map the approved trace to the seven contract sections. Specify web share inputs, paste and copy fallbacks, exact text, validation, draft storage, review invalidation and deletion.
2. Define install and recovery steps, the member-controlled AI exchange, the [paid offer boundary](../../02_contract/access-and-offer.md) and opt-in counting. Give private services a separate review and expose only their approved public interface.
3. Give each behavior a test ID and one observable result. Document what needs a PWA install, phone, network, human prompt or separately approved operation.

## Independent checks

- [ ] Trace both languages using only the proposed contract. Check an offline run.
- [ ] Test on paper for hostile inputs, canceled shares, unavailable AI and late replies.
- [ ] No production credential, internal endpoint, paid bypass or account control enters Lite.

**Return** Contract revision, unresolved items and coverage by test ID.

**Human gate** Accept behavior per component. Hold affected sections wherever terms or permissions are missing.
