// Standup Alibi Sprint — locked entry text, written byte-exact.
import { mkdirSync, writeFileSync } from "node:fs";

const lockedText =
  "At 8:59, the turnstile rejected me but let my LinkedIn headshot into standup instead.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", lockedText, "utf8");
console.log("wrote /output/entry.txt");
