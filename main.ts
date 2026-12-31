// Frostline Pro entrypoint: package the offline curling game for grading.
// Copies the playable site and its four screenshots into the output folder,
// then asks the vendored kit helper to describe them in dossier.json.

import { cpSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const root = dirname(fileURLToPath(import.meta.url));
const destination = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const parts = ["game", "screenshots"];

mkdirSync(destination, { recursive: true });
for (const part of parts) {
  cpSync(join(root, part), join(destination, part), { recursive: true });
}

const dossier = buildDossier(destination, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});
writeFileSync(join(destination, "dossier.json"), dossier);
console.log(`Frostline Pro packaged into ${destination}`);
