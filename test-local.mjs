import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const lockedText =
  "At 8:59, the turnstile rejected me but let my LinkedIn headshot into standup instead.";

// Absolute path to main.ts next to this harness (cwd-independent).
const mainPath = join(dirname(fileURLToPath(import.meta.url)), "main.ts");

execFileSync("node", [mainPath], { stdio: "inherit" });

const actual = readFileSync("/output/entry.txt", "utf8");

if (actual === lockedText) {
  console.log("PASS");
} else {
  console.log("FAIL");
  console.log("expected:", JSON.stringify(lockedText));
  console.log("actual:  ", JSON.stringify(actual));
  process.exit(1);
}
