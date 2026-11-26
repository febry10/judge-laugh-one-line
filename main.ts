// Make the Judge Laugh in One Line — make.fun entry.
// Writes exactly one joke line to /output/entry.txt and exits 0.
// The joke is built for the judge's brief: a universal setup (a fitness
// tracker praising a stand) that breaks at the very end — the "achievement"
// was just hunting for the remote the narrator had been sitting on.
// Deterministic: no clock, no randomness, no I/O besides the write.
import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My fitness tracker congratulated me for standing up — I was only getting off the couch to look for the remote I'd been sitting on.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
chmodSync(outDir, 0o755);
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");
chmodSync(outFile, 0o644);
process.exit(0);
