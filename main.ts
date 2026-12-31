// CURLING: FROSTLINE — LAST LIGHT PRO, entrypoint for make.fun's
// "Make the best curling game" bounty.
//
// The game is the static site under game/ (open game/index.html in desktop
// Chrome; it plays offline from its own files, no network, no build step).
// This program hands the entry in: it copies game/ and screenshots/ beside
// this file into the output directory (/output in the grader,
// $MAKEFUN_OUTPUT_DIR locally) and writes dossier.json with buildDossier
// from vendor/makefun-game.ts, the kit's library copied unchanged.
//
// Local check:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(here, "game"), join(out, "game"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
    game_path_max_bytes: 1000,
  }),
);
console.log("FROSTLINE — LAST LIGHT PRO handed in: the lake, the house, the golden furrow ->", out);
