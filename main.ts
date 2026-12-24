import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const inputDir = "/input";
const outputDir = "/output";
mkdirSync(outputDir, { recursive: true });

for (const name of readdirSync(inputDir).filter(x => x.endsWith(".in")).sort()) {
  const lines = readFileSync(join(inputDir, name), "utf8").trim().split(/\r?\n/);
  const n = Number(lines[0]);
  if (lines.length !== n + 1) throw new Error("Invalid input");

  const out = lines.slice(1).map(line => {
    const [, size, ceiling, capacity] = line.trim().split(/\s+/).map(Number);
    const bid = 3 * size + 1;
    return size <= capacity && bid <= ceiling ? String(bid) : "pass";
  });

  writeFileSync(join(outputDir, name.replace(/\.in$/, ".out")), out.join("\n") + "\n");
}