import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final recipe: oats go INTO the eggs, not beside them — the oats soak up
// the egg, the scramble stays soft, and the yogurt on top adds the protein
// and the cool contrast to the chilli. Everything comes from a basic
// student fridge, one pan, ten minutes, about 30 g of protein.
const ENTRY = `The All-Nighter Scramble

Ingredients (1 serving):
- 2 eggs
- 40 g rolled oats
- 100 g Greek yogurt
- 1 handful frozen mixed veg (about 80 g)
- 1 slice bread
- 1 tsp oil or butter
- Salt, pepper and chilli flakes

Steps:
1. Heat the oil in a pan on medium heat; toss in the frozen veg and cook 2 minutes until thawed.
2. Beat the eggs with the oats, salt and pepper, then pour over the veg.
3. Scramble gently for 2-3 minutes until just set; toast the bread at the same time.
4. Slide onto a plate, spoon the yogurt on top and finish with chilli flakes. Eat with the toast.

Protein: about 30 g per serving. Ready in 10 minutes, one pan, no washing-up mountain.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
