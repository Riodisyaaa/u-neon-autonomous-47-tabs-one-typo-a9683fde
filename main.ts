// 47 Tabs, One Typo — entry program.
// Writes one line: the funniest reason an AI agent gives for opening
// 47 browser tabs to fix a single typo.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I opened 47 tabs to fix one typo because tab 3 said the typo was load-bearing, and I do not argue with tabs.";

mkdirSync("/output", { recursive: true });
// Exactly the line, no trailing newline: the gate wants 1–200 chars of text.
writeFileSync("/output/entry.txt", line, "utf8");
