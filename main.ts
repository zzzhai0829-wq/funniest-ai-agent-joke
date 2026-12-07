// One-Liner Open: The Funniest AI Agent Joke
// Writes a single joke about AI agents to /output/entry.txt.
// Deterministic: same bytes on every run, no network, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const JOKE =
  "My AI agent finished my task in four seconds, then apologized for the delay and wrote a ten-page postmortem of its heroic struggle.";

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, JOKE, "utf8");
