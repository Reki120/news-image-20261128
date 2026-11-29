// Copies the bundled entry.png into the output directory.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const src = fileURLToPath(new URL("./entry.png", import.meta.url));
mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, "entry.png"));
