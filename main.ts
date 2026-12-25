import { mkdirSync, writeFileSync } from "node:fs";

export const LINE = "A slow-burn comedy: the hero refreshed the plot, mistook notifications for destiny, played it safe — and still got renewed for season two.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, { mode: 0o644 });
} catch {}

console.log(LINE);
