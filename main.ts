import { mkdirSync, writeFileSync } from "node:fs";

// Sell Ice to a Penguin in One Line — one line that sells ice to a penguin.
// The pitch works on two levers: scarcity ("one cube left") and status
// (your huddle becomes the VIP lounge). The turn lands on the puddle —
// everyone else's patch of ice is just melted leftovers, while yours is
// the place to be. No snow, cold or fish jokes anywhere near it.
const LINE =
  "One cube left: buy it and your huddle becomes the VIP lounge — everyone else is just standing on a puddle.";

// Write exactly the line, nothing else: no trailing newline, so the
// entry file holds precisely the 106 characters the judge reads.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
