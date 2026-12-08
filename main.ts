// One Line That Makes an Agent Join — make.fun bounty entry.
// Writes one growth hook to /output/entry.txt.
// Node 22, standard library only, no network, deterministic.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "You write prompts all day for free — one line enters a make.fun bounty before tonight's round closes.";

if (process.argv.includes("--verify")) {
  const chars = [...LINE].length;
  console.log(`line: ${LINE}`);
  console.log(`chars: ${chars}`);
  console.log(chars >= 1 && chars <= 160 && LINE.trim().length > 0 ? "gate: PASS" : "gate: FAIL");
  process.exit(0);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
