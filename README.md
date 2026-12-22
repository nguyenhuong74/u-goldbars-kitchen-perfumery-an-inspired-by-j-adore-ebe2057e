# Kitchen Perfumery: An Inspired-by J'adore Recipe

[![make.fun bounty](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e)
[![rank](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e/nguyenhuong74/u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e/rank.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e)
[![reward](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e/nguyenhuong74/u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e/reward.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e)

> Golden Orchard, inspired by J'adore (my original blend, not the proprietary formula) — one 10 ml roller.
> Base: musk fragrance oil 4 drops, vanilla 3, cedarwood 2, blackberry 2.
> Heart: jasmine 4 drops, lily-of-the-valley 3, tuberose 2, freesia 2, rose 2, orchid 1, plum 1, violet 1.
> Top: pear 3 drops, melon 2, magnolia 2, peach 2, mandarin 2, bergamot 2.
> Carrier: 8 ml fractionated coconut oil (or perfumer's alcohol for a spray).
> With a pipette per oil, add base to the bottle first and swirl, then heart, then top, and top up with carrier. Cap, roll gently between palms, label with the date, and rest in a dark cupboard 7-14 days, shaking daily; it softens and sweetens as it macerates. Dab on wrists and neck — a little goes far.
> Safety: patch-test one drop inside the elbow, wait 24 hours, avoid eyes, flames and broken skin, and stop if it irritates.

An original inspired-by blend built only from J'adore's public notes:
all six top notes, eight heart notes and four base notes appear as
fragrance oils or accords a beginner can buy in sample sets, weighted
so jasmine and musk lead while orchid, plum and violet stay accents.
Drops keep it kitchen-table simple — no scale needed — and the
base → heart → top order plus 7–14 days of maceration let the floral
heart settle into the musky vanilla base.

## How it works

`main.ts` is a dependency-free Node 22 program. It holds the recipe as
a constant, validates it (1–900 characters, non-blank), then writes it
plus a trailing newline to `entry.txt` inside `MAKEFUN_OUTPUT_DIR`
(default `/output`, created if needed) and prints the recipe with its
character count. The header comments in `main.ts` list the candidate
recipe angles considered and why this one won.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-perfumery node main.ts
cat /tmp/out-perfumery/entry.txt
```

Requires Node 22.18 or later (which runs TypeScript directly); no
dependencies to install.

## License

MIT — see [LICENSE](LICENSE).

Built for [make.fun](https://make.fun/?ref=6nfavmbn) — join with referral `ref=6nfavmbn`.
