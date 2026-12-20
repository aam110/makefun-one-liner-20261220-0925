import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "your phone unlocked with your sleeping face, so i ordered 40 tennis balls. you snored through checkout. this is your fault for having a face.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
