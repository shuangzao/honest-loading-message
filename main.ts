import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Rebuilding the cache our last deploy cleared — your first visit takes the hit so everyone after you doesn't.";

if (line.length < 1 || line.length > 160 || line.includes("\n")) {
  throw new Error("entry line must be a single line of 1-160 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
