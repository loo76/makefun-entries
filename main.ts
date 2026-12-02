import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "One star. Solid ground, they said. It is a cracker over lava, and the cracker drifts.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
