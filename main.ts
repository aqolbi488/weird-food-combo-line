import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "At 2am, durian mashed onto salty potato chips tastes like a tropical storm crashing the snack aisle — creamy, funky, and crunching loud enough to wake the whole boarding house.";

function validate(line: string): void {
  const len = [...line].length;
  if (len < 1 || len > 199) {
    throw new Error(`entry length ${len} outside 1-199`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be whitespace-only");
  }
  const lower = line.toLowerCase();
  for (const banned of [" because ", " so ", " then "]) {
    if (lower.includes(banned)) {
      throw new Error(`writing-rule violation: contains "${banned.trim()}"`);
    }
  }
}

validate(LINE);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
