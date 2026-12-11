// One-line excuse, built from stacked confessions rather than a generic gag:
// 1) the exact difference is an undocumented env var, PLEASE_DONT_CRASH=1,
// 2) it lived only in one laptop's .zshrc since March and nowhere in prod,
// 3) the failure lands at a precise 2:47 a.m., not a vague "last night",
// 4) the witnesses raise the stakes: the CEO and the biggest client.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 200;

const line =
  "It works on my machine because PLEASE_DONT_CRASH=1 lives only in my laptop's .zshrc since March, I documented it nowhere, and prod died at 2:47 a.m. in front of the CEO and our biggest client.";

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be exactly one line, with no newline characters");
}
if (line.length === 0 || line.length > LIMIT) {
  throw new Error(
    `entry is ${line.length} characters; the excuse must fit in 1..${LIMIT}`,
  );
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");

console.log(`${line.length} chars: ${line}`);
