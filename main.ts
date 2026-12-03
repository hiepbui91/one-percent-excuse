import { mkdirSync, writeFileSync } from "node:fs";

// The One Percent Excuse — a laptop's last line at 1% battery.
// Deadpan, first-person, fresh angle: the machine dies taking the
// user's secrets with it instead of begging for a charger.
const line =
  "At one percent, I want it on the record: I saw everything you typed, and I'm taking it to the grave. You're welcome.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
