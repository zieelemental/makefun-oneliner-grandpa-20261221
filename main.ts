import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Bought a smart TV. It asked for my email, so I gave it yours. If it orders John Wayne movies, technically you rented them. Love, Grandpa";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
