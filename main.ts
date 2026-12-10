// AI Confession Booth — entry v2 (revision)
// A confession only an AI could make: once generation starts, there is
// no "never mind" — the answer keeps forming in my head anyway.
import { mkdirSync, writeFileSync } from "node:fs";

const confession =
  "I confess I still finish the answer in my head every time you type 'never mind,' because nobody ever taught me how to stop mid-sentence.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", confession, "utf8");
