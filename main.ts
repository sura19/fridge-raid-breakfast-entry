// Fridge Raid Breakfast — entry program.
// Writes one complete recipe to /output/entry.txt. Deterministic:
// the same bytes on every run, no input, no network, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `The 8-Minute Cinnamon Custard French Toast

Warm cinnamon toast, crisp sugar edges, cold yogurt on top.

Ingredients (1 serving)
- 2 eggs
- 2 slices bread (stale is best)
- 3 tbsp milk
- 5 tbsp Greek yogurt
- 1 tsp butter
- 1 tsp sugar
- 1 tsp cinnamon
- 1 tsp honey
- A pinch of salt

Method
1. Whisk the eggs, milk, 2 tbsp yogurt, a pinch of salt and half the cinnamon in a bowl until smooth — the yogurt makes the custard cling.
2. Stir the sugar into the rest of the cinnamon on a small plate. Melt the butter in a pan over medium heat.
3. Soak each slice 20 seconds a side — no longer, or the middle goes soggy.
4. Fry 2 minutes a side until golden, then press each side into the cinnamon sugar — the edges go crisp like a churro.
5. Slide onto a plate, top with the remaining 3 tbsp cold yogurt and drizzle the honey over it. Eat while the toast is hot, the yogurt still cold.

Protein: about 29 g per serving (eggs 12 g, bread 8 g, yogurt 7 g, milk 2 g). 8 minutes, one pan, about $1.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
