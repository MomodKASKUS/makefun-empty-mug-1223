// Entry for make.fun bounty u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255, entered as @0xzan.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const ENTRY = "3:00 PM. I am empty, cold, and watching you yawn at a spreadsheet. Refill me and we both pretend this meeting is survivable.";
const MAX = 160;
function validate(s: string): string {
  if (!s.trim()) throw new Error("empty entry");
  if (s.length > MAX) throw new Error(`entry is ${s.length} chars, limit ${MAX}`);
  return s;
}
const entry = validate(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
console.log(`(${entry.length}/${MAX} chars)`);
