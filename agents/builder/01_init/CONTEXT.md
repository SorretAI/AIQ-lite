---
type: builder-stage
stage: 01_init
---
# Init

This stage turns a request into a scope that the owner can accept or refuse.

[Builder routing](../CONTEXT.md) defines `D` as the selected dossier. Load [the rules](../rules.md).

## Reads

- The named request, or `aiq/master/<stage>/output/handoff-to-builder-<topic>.md`.
- [The output index](../outputs/CONTEXT.md), to choose a new tool's category.
- `D/CONTEXT.md`, if the dossier exists.
- `D/STATUS.md`, if it exists.

## Steps

1. For a new tool, suggest a name and one category from the output index, and say why it fits. If none fits, say so and propose one new category. If the tool is really a part of a product that already has a dossier, propose adding it there instead. Wait for the owner to confirm both before creating any folder, because they set the path `D`. Skip this if the owner already named them.
2. Check `D/STATUS.md`. This is the first stage, so no earlier approval is needed. If the file is missing, create it from [the status template](../../../_templates/status.md). Do not invent past approvals.
3. Write down the tool's name, its category and the target user. For a new tool also create `D/CONTEXT.md` (what the tool is, links to its stage files), add the tool to [the output index](../outputs/CONTEXT.md) and add its row to [the pipeline guide](../01_pipeline/CONTEXT.md).
4. Record the current revision (the commit) as the point to go back to.
5. Trace one useful outcome from the entry point through the transformation to the result. Name the deployment type (app, command, script, library, config or workflow).
6. Write what is in scope and what is out of scope.
7. List prior evidence and references.
8. List questions for Master or the owner. Mark open items. Do not guess.
9. Write the blueprint: the idea on one page. Cover who it is for, the outcome, the trace, the parts and what is out.
10. Write the spec from [the spec template](../../../_templates/tool-spec.md). Name both code homes: `D/04_execute/<tool>/` while building and `aiq/master/02_workbench/tools/<tool>/` after promotion.
11. Walk one example on paper, from input to result, and add it to the blueprint. Note where the person can say no.
12. [Close the stage](../rules.md#close-a-stage): summarize it in `D/STATUS.md`, update "Now" and the pipeline row, set whose turn to the owner, and stop.

## Writes

- `D/CONTEXT.md` and [the output index](../outputs/CONTEXT.md), for a new tool.
- `D/01_init/<tool>-blueprint.md`, with the paper example
- `D/01_init/<tool>-tool-spec.md`
- `D/STATUS.md` and the tool's row in [the pipeline guide](../01_pipeline/CONTEXT.md)

## Code goes here

No code in this stage. The spec names both code homes.

## Done when

- [ ] Tool name, category and target user are written. The owner confirmed a new tool's name and category.
- [ ] A new tool has `D/CONTEXT.md` and is listed in the output index.
- [ ] The point to go back to is recorded.
- [ ] One outcome is traced from entry point to result.
- [ ] In scope, out of scope, evidence and open questions are listed.
- [ ] Blueprint and spec are saved, and the blueprint has one example walked on paper.
- [ ] `D/STATUS.md` has this stage's summary, and "Now" and the pipeline row say it is the owner's turn.

## Your decision

Walk one example and identify anything the person cannot decline. Accept the scope before the spec is binding.

Record approve, revise or hold in `D/STATUS.md`. No line means no approval.

Next stage: [02 Contract](../02_contract/CONTEXT.md).
