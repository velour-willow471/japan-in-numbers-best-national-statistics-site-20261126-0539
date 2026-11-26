// Japan in Numbers — the hand-in program (Node 22, standard library only).
//
// The site is plain static files under app/ (index.html plus the modules,
// styles and data it loads, no build step, no network requests). This
// program hands it in: it copies app/ and screenshots/ from beside this
// file into the output directory and writes output/dossier.json, the
// summary the judge reads, with the vendored make.fun library.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output. The
// program is deterministic: two runs write byte-identical files.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });

mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

// The scorer's own caps: the dossier text is capped at 160 KiB, at most
// 4 screenshots of at most 256 KiB each, at most 993 files and
// directories in app/ totalling at most 16 MiB. vendor/makefun-frontend.ts
// must stay exactly as the kit shipped it: the scorer rebuilds the
// dossier with its own copy and compares byte for byte.
writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
