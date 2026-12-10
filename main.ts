// The Robots Moved In: one-line joke about robots quietly taking over everyday life.
// Writes exactly one line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "My robot vacuum has started a union — it refuses to clean under the couch until I admit the crumbs are mine.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
