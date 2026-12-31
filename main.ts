import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence =
  "I am the 7:42 Route 14 bus, I saw Alvarez at Elm Street, red umbrella raised, I counted three empty seats, and my brakes worked; stopping felt optional.";

// Default to /output; OUTPUT_DIR overrides it for local runs and tests.
const outputDir: string = process.env.OUTPUT_DIR || "/output";
const outputPath: string = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, sentence + "\n", "utf8");
console.log(sentence);
