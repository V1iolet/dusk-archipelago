/**
 * Dusk Archipelago — make.fun flight-game entry packager.
 *
 * Run with Node 22+ (type stripping):
 *   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
 *
 * Copies the static game and its JPEG screenshots into
 * MAKEFUN_OUTPUT_DIR (or ./out when the env var is unset), then writes
 * dossier.json with buildDossier from the vendored make.fun library
 * (vendor/makefun-game.ts, copied byte-for-byte from the bounty kit),
 * so the dossier matches what the scorer rebuilds from game/ and
 * screenshots/.
 */
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError, type DossierCaps } from "./vendor/makefun-game.ts";

const root: string = dirname(fileURLToPath(import.meta.url));
const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? join(root, "out");

function countFiles(dir: string): number {
  if (!existsSync(dir)) return 0;
  let n = 0;
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    n += statSync(full).isDirectory() ? countFiles(full) : 1;
  }
  return n;
}

function copyTree(from: string, to: string): void {
  // Clear the previous copy first so stale files (e.g. superseded
  // screenshots) never leak into a later dossier.
  rmSync(to, { recursive: true, force: true });
  mkdirSync(to, { recursive: true });
  cpSync(from, to, { recursive: true });
}

mkdirSync(outDir, { recursive: true });
copyTree(join(root, "game"), join(outDir, "game"));
copyTree(join(root, "screenshots"), join(outDir, "screenshots"));

// The scorer's caps for this bounty: only text_max_bytes shapes the
// dossier bytes; the rest make this program refuse exactly what the
// scorer would refuse.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(outDir, "dossier.json"), buildDossier(outDir, caps));
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: no dossier.json written: ${err.message}`);
    if (err.limit) console.error(`  cap exceeded: ${err.limit}`);
    process.exit(1);
  }
  throw err;
}

console.log(`Dusk Archipelago packaged -> ${outDir}`);
console.log(
  `  game files: ${countFiles(join(root, "game"))}, ` +
    `screenshots: ${countFiles(join(root, "screenshots"))}, ` +
    `dossier.json: ${statSync(join(outDir, "dossier.json")).size} bytes`,
);
console.log(`  sources: ${relative(root, join(root, "game"))}/ + screenshots/ (JPEG)`);
