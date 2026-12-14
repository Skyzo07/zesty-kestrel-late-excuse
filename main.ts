import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry I'm late, I practiced this apology in the mirror and got into an argument with myself about the tone.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
console.log(excuse);
