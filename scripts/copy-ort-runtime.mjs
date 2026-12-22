// Copies the ONNX Runtime Web (CPU / WebAssembly) files that the background
// remover needs from `node_modules/onnxruntime-web/dist` into `public/ort/`,
// so they are served by the site itself instead of from a CDN (the site's
// Content-Security-Policy only allows its own origin). Same idea as
// `copy-ffmpeg-core.mjs`: it runs from the `postinstall` npm script, and the
// copy is not committed (the .wasm is ~15 MB).
//
// Only these two files are used (the JavaScript glue and the WebAssembly
// binary); the package ships many more variants (WebGPU, WebGL, JSPI...) that
// this site does not load.

import { existsSync, mkdirSync, copyFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = dirname(dirname(fileURLToPath(import.meta.url)));
const sourceDir = join(projectRoot, "node_modules", "onnxruntime-web", "dist");
const targetDir = join(projectRoot, "public", "ort");

const FILES_TO_COPY = ["ort-wasm-simd-threaded.mjs", "ort-wasm-simd-threaded.wasm"];

function main() {
  if (!existsSync(sourceDir)) {
    console.warn(
      "[copy-ort-runtime] node_modules/onnxruntime-web/dist not found — skipping copy. " +
        "Run `npm install` first; the background remover cannot load its engine until this has run once."
    );
    return;
  }

  mkdirSync(targetDir, { recursive: true });
  for (const file of FILES_TO_COPY) {
    const from = join(sourceDir, file);
    if (!existsSync(from)) {
      console.warn(`[copy-ort-runtime] ${file} is missing in onnxruntime-web/dist — the package layout changed.`);
      process.exitCode = 1;
      continue;
    }
    copyFileSync(from, join(targetDir, file));
  }
  console.log(`[copy-ort-runtime] copied ${FILES_TO_COPY.length} files to public/ort/`);
}

main();
