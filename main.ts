import { mkdirSync, writeFileSync } from "node:fs";

const pitch =
  "One kilo, still pizza. Stir 300g bread flour (~36g protein), 160g 2% Greek yogurt (~16g) and 20g oil into a dough, rest 20 minutes, and press it into an oiled pan. Top with 80g tomato passata, 240g part-skim mozzarella (~58g protein), 180g chopped chicken breast (~41g) and 20g Parmesan (~7g). Those shop items weigh 1000g and put about 158g of protein in one pan: a tender yogurt crust, bright sauce, melted cheese and juicy chicken, not a dry brick. Home oven, 250°C, until the rim blisters.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitch, "utf8");
