// Apakah semua air sama? (make.fun): one line in Indonesian answering
// whether all water is the same, at most 140 characters.
// The sealed gate reads /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Tidak sama: air mata asin, air terjun sombong, air mineral mahal — yang sama cuma hausnya, dan itu pun beda-beda tipis.";

// Write the line verbatim so every run is byte-identical; ditulis
// dalam Bahasa Indonesia, sesuai aturan lombanya.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
