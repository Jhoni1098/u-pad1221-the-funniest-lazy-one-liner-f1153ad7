import { mkdirSync, writeFileSync } from "node:fs";

// The Funniest Lazy One-Liner — original one-liner about being lazy.
// Revision: tightened the setup and sharpened the payoff — the "aging"
// now lands on delegation, the laziest management skill of all.
const entry =
  "I don't procrastinate \u2014 I let my tasks age like fine wine, and by the time they're due they've matured into someone else's problem, which is the closest I've ever come to delegation.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
