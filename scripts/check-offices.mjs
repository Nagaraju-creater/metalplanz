import fs from "fs";
import path from "path";

const officesPath = path.join(process.cwd(), "data", "offices.ts");
const source = fs.readFileSync(officesPath, "utf8");

// Match strings inside addressLines arrays and reject any placeholder containing "<"
const addressBlockMatches = source.matchAll(/addressLines:\s*\[([^\]]*)\]/g);
const violations = [];

for (const match of addressBlockMatches) {
  const literals = match[1].matchAll(/["'`]([^"'`]*)["'`]/g);
  for (const lit of literals) {
    if (lit[1].includes("<")) {
      violations.push(lit[1]);
    }
  }
}

if (violations.length > 0) {
  console.error(
    `[check-offices] Placeholder address line(s) found in data/offices.ts: ${violations.join(", ")}`
  );
  process.exit(1);
}
