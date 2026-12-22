// Kitchen Perfumery: an inspired-by J'adore recipe (make.fun bounty).
//
// Candidate angles considered:
// 1. "Golden Orchard" roller — all 18 named notes as buyable fragrance
//    oils/accords, grouped base/heart/top, coconut-oil carrier.
// 2. Minimal 6-oil version (pear, jasmine, rose, musk, vanilla, bergamot)
//    — easier shopping, but drops most named notes, weak fidelity.
// 3. Alcohol spray with gram weights — precise, but needs a 0.01 g scale
//    and flammable-solvent handling, less kitchen-table friendly.
// 4. Solid perfume balm — cute, but wax ratios crowd out the note list
//    inside 900 characters and muddy the floral heart.
//
// Self-review: angle 1 wins. It covers every public note at sensible
// relative strengths (jasmine/musk lead, orchid/plum/violet as accents),
// uses drops a beginner can count with pipettes, keeps one 10 ml bottle,
// and leaves room for mixing order, maceration and a patch-test note.
// Angle 2 was safer but generic; 3 and 4 add equipment without adding
// fidelity. Weakness of 1: many small bottles to buy — mitigated by
// noting fragrance oils/accords, sold in cheap sample sets.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Golden Orchard, inspired by J'adore (my original blend, not the proprietary formula) — one 10 ml roller.
Base: musk fragrance oil 4 drops, vanilla 3, cedarwood 2, blackberry 2.
Heart: jasmine 4 drops, lily-of-the-valley 3, tuberose 2, freesia 2, rose 2, orchid 1, plum 1, violet 1.
Top: pear 3 drops, melon 2, magnolia 2, peach 2, mandarin 2, bergamot 2.
Carrier: 8 ml fractionated coconut oil (or perfumer's alcohol for a spray).
With a pipette per oil, add base to the bottle first and swirl, then heart, then top, and top up with carrier. Cap, roll gently between palms, label with the date, and rest in a dark cupboard 7-14 days, shaking daily; it softens and sweetens as it macerates. Dab on wrists and neck — a little goes far.
Safety: patch-test one drop inside the elbow, wait 24 hours, avoid eyes, flames and broken skin, and stop if it irritates.`;

const count = [...RECIPE].length;
if (count < 1 || count > 900 || RECIPE.trim() === "") {
  throw new Error(`entry must be 1-900 characters, got ${count}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE + "\n", "utf8");
console.log(RECIPE);
console.log(`\n[${count} characters]`);
