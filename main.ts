import { mkdirSync, writeFileSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const line =
  "Fixed: socks no longer vanish in the dryer; they now resurface as single gloves in the wrong drawer. Known issue: the dryer still eats one.";

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
