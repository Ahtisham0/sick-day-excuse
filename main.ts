// The Funniest Sick-Day Excuse — writes one fresh, believable excuse line.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Can't come in today — I sneezed mid-stretch and my back's gone on strike, so I'm negotiating with a hot water bottle.";

// Gate: 1–200 chars, single line, no trailing newline counted.
const line = excuse.trim().slice(0, 200);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
