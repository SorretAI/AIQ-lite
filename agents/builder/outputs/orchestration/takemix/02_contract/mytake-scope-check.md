---
type: contract-annex
revision: 6
decision: revise
---
# Read this first · MyTake scope check

**Replaced by scope v7; kept for history.** Luisfe [asked for revision](02_decisions/v6-02-contract.md) on 28 December 2026 and then approved [scope v7](../01_init/mytake-scope-v7.md).

[Contract](mytake-contract-v6.md) · [Approval record](02_decisions/v6-00-scope.md) · [Specification v6](../01_init/mytake-tool-spec-v6.md)

On 28 December 2026 you chose "Approve all" without a full read. You can still change any row below. The only cost now is rewriting documents, because nothing has been built.

## What you already approved

| Choice | What you get | What you give up | If you change your mind |
|---|---|---|---|
| Five free formats from one phone, no account | A message, card, carousel, reel and page from one take | Sync between devices and account features | Name the format or the rule to change |
| A campaign of exactly four outputs | One brief gives a post, a carousel, a page and a 12-second video | A longer sales video, for now | Add the longer video and its review work |
| 3D as optional background clips | Striking scenes made with Blender, a free 3D program | Live 3D that you can turn on the phone | Drop 3D, or ask for phone 3D in a later release |
| Five graphics tools | Lobster makes the motion, a small C program draws, a Rust program checks files, Goose makes desktop tools and Blender makes 3D | A small, simple toolset | Drop a tool. Goose is the easiest to drop |
| AI images and video as a workstation aid only | Textures, background plates and ideas | AI on the phone, and AI words, logos or faces | Turn the aid off, or widen it after a new review |
| What leaves the phone | Only selected words, one instruction and approved media, moved by hand | Automatic links to your computer | Allow nothing, or add a link later |
| $1 help | Seven days of help with one setup or automation problem, by message, plus one recheck | Open-ended help | Change the price, length or limit |
| MoA and MAB later | Nothing extra now | MoA, a helper that reads results on your own posts, and MAB, automatic comparison of post versions | Bring either back with its own review |
| Cards as PNG on the phone, editable drawing files (SVG) in the public files | Ordinary pictures on the phone, editable drawing files (SVG) for those who want them | Editable drawing files saved from the phone | Ask for phone SVG and its extra tests |
| Licenses | Anyone may reuse and sell the work. Shared changes to Blender scripts stay open. Art needs credit | Exclusive control. Others may use and sell this work | Change before anyone outside contributes |
| First experiment | Facebook text post against carousel, counting Try MyTake presses per 100 page loads | A count of real people | Compare only the numbers Facebook shows |
| Who does the work | You approve, Opus designs, Sonnet 5.6 subagents read and write, another one checks | The earlier model assignments, now retired | Name a different split before anything is assigned |

## What this contract adds

These choices are new. You have not approved them.

| No. | Plain meaning | Reason |
|---|---|---|
| N1 | Reels and the campaign video have no sound in the first release | The approved text mentions narration, but recording it needs a voice, consent and extra tests. Captions carry the words |
| N2 | Reels run 6 to 30 seconds, 12 by default. Background clips stay at most 12 seconds | The reel range is carried from v5 |
| N3 | A package brought to a phone never contains SVG. SVG card files ship only beside the packages in the public repository | A phone cannot tell who really made a file. The approved text allowed SVG from our own packages |
| N4 | Packages have fixed [size and count limits](mytake-scene-package-v6.md#limits) | A phone must refuse a huge or hostile file before loading it |
| N5 | Blender scripts use GPL-3.0-or-later | You approved GPL without naming a version |
| N6 | The $1 offer lists no paid extras in the first release | None has been defined. The rule to skip extras stays for later |
| N7 | Presses of Try MyTake can be counted only on campaign pages, never on personal pages, and the counter stays off until its own review | Personal pages keep their privacy |
| N8 | Two drawings of the same frame may differ only [slightly](mytake-scene-package-v6.md#proofs) | Two computers rarely draw identical pixels |
| N9 | If the file checker fails its test, you cannot add your own photos or open new packages. If a stranger cannot rebuild the campaign, we don't claim that they can | The approved text did not say. See the [proofs](mytake-scene-package-v6.md#proofs) |
| N10 | Goose has no required job, except as the backup if Lobster fails test P1. One optional review window comes last and nothing waits for it | The architect's honest view: if five tools feel like too many, drop this one first |
| N11 | The first release ships without counted links. Basic local history ships in the first release and only counted links wait. Private link counts and the two-link rehearsal (T10, T11b, T12 and T13) come after it. Specification v6 still asks for that rehearsal as full evidence later | They need hosting. The part of T11 that needs no hosting, T11a, is still tested in the first release |
| N12 | The [campaign brief form](mytake-contract-v6.md#3-input-and-output-contract) and the [short $1 offer text](mytake-campaign-and-offer-v6.md#offer-text) are new | The approved text did not contain them |
| N13 | A package's fingerprint is shown beside it and not stored inside, although the specification listed it as part of the package | A file cannot hold its own fingerprint |

## Still open, and what each one blocks

| Open | Blocks |
|---|---|
| Sales terms: start of the seven days, reply times and capacity, refunds, payment provider, what the recheck covers | Checkout only |
| Hosting approval and a check of how presses are counted | Measuring the first experiment on your own page |
| The exact test phone and exact tool versions | Finishing the Resolve plan and test P3 |
| The contribution rules say contributions are Apache-2.0, but Blender scripts and art now have other licenses | Accepting outside Blender or art contributions |

## How to answer

Say **approve**, **revise** and name the row, or **hold**. Approval only lets someone write the build plan (stage 03). It doesn't authorize building.
