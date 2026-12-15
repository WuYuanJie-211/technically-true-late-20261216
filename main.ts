import { chmodSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "I was detained by an unavoidable biological process that required my eyes shut for eight hours; it released me at 9:06.";

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";

if (ENTRY.length < 1 || ENTRY.length > 180) {
  throw new Error(`entry length ${ENTRY.length} outside 1..180`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY, "utf8");
chmodSync(out, 0o644);

const back = readFileSync(out, "utf8");
if (back !== ENTRY) {
  throw new Error("read-back content mismatch");
}
const mode = statSync(out).mode & 0o777;
if (mode !== 0o644) {
  throw new Error(`output mode ${mode.toString(8)} != 644`);
}
if (back.length < 1 || back.length > 180) {
  throw new Error(`read-back length ${back.length} outside 1..180`);
}

console.log(`wrote ${ENTRY.length} chars to ${out} (mode 644, verified)`);
