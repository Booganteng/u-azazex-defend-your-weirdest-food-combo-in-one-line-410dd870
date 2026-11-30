import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Cold vanilla ice cream drowned in soy sauce tastes like salted caramel that took a wrong turn and came back better.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
