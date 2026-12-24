// Strategy: bid the lowest valid integer; pass if capacity or ceiling makes bidding invalid.
import { readdirSync, readFileSync, writeFileSync, mkdirSync, statSync } from "node:fs";
import { join } from "node:path";
const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
function decide(line: string): string {
  if (!line.trim()) return "pass";
  let v: number[] = [];
  try {
    const x = JSON.parse(line);
    if (Array.isArray(x)) v = x.map(Number);
    else if (x && typeof x === "object") {
      const o = x as Record<string, unknown>;
      const keys = [["order","orderNumber","number","id"],["size","capacity","units"],["ceiling","priceCeiling","maxPrice","limit"],["capacityLeft","remainingCapacity","left"],["seat","position"]];
      v = keys.map(g => { const k = g.find(k => o[k] !== undefined); return k ? Number(o[k]) : NaN; });
    }
  } catch {}
  if (v.length < 5 || v.slice(0,5).some(n => !Number.isFinite(n))) v = (line.match(/-?\d+/g) || []).map(Number);
  if (v.length < 5) return "pass";
  const [,size,ceiling,left] = v;
  if (![size,ceiling,left].every(Number.isInteger) || size < 1 || size > left) return "pass";
  const bid = 3 * size + 1;
  return bid <= ceiling ? String(bid) : "pass";
}
mkdirSync(outputDir,{recursive:true});
for (const name of readdirSync(inputDir).filter(n => statSync(join(inputDir,n)).isFile()).sort()) {
  const src = readFileSync(join(inputDir,name),"utf8");
  const lines = src.split(/\r?\n/);
  if (lines[lines.length-1] === "") lines.pop();
  const out = lines.map(decide).join("\n");
  writeFileSync(join(outputDir,name.replace(/\.in$/, ".out")),out + (out ? "\n" : ""),"utf8");
}
