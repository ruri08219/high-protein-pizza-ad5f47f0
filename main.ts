// Pitch the 1 kg High-Protein Pizza — make.fun entry.
//
// Writes one short pitch for the 1 kg high-protein pizza recipe to
// /output/entry.txt. The pitch names the ingredients and amounts that carry
// a whole kilo of pizza to a high protein count, sells the eating, and stays
// practical for an ordinary cook with a home oven.
//
// Deterministic: no input, no network, no dependencies, same bytes every run.

import { writeFileSync } from "node:fs";

const ENTRY =
  "Put it on the kitchen scale: 1,000 g of pizza, 130 g of protein. " +
  "The dough is 300 g Greek yoghurt kneaded with 300 g flour \u2014 no yeast, " +
  "no proving, just roll it out. Then 150 g passata, 150 g mozzarella, " +
  "200 g chicken breast, and 15 minutes at 220\u00b0C. Crisp base, cheese " +
  "that pulls, chicken that stays juicy, sauce that tastes of tomato, " +
  "not compromise. A whole kilo of pizza \u2014 and the only thing left " +
  "to explain is why there's none left.";

writeFileSync("/output/entry.txt", ENTRY, "utf8");
