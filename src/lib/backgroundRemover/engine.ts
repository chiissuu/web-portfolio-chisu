// Loads MODNet with ONNX Runtime Web and runs it. Isolated from React like
// `videoConverter/ffmpegClient.ts`: the component only calls `loadEngine()` and
// `removeBackground()`.
//
// Nothing here runs until the user presses the button: `onnxruntime-web` is
// imported dynamically inside `loadEngine`, so the library, the model (6.6 MB)
// and the WebAssembly runtime (~15 MB) are only downloaded on this tool's page
// and only when needed. The home page and `/tools/` never reference any of it.
//
// Single-threaded on purpose (`numThreads = 1`): a multi-threaded runtime needs
// cross-origin isolation headers (COOP/COEP), which this static site does not
// send, and the model is small enough that one thread takes a second or two.

import { withBase } from "../paths.js";
import {
  MAX_OUTPUT_SIDE,
  MODEL_BYTES,
  MODEL_LONG_SIDE_MAX,
  MODEL_PATH,
  MODEL_SHORT_SIDE,
  MODEL_SIDE_MULTIPLE,
  ORT_DIR,
} from "./constants";

type Ort = typeof import("onnxruntime-web/wasm");
type Session = import("onnxruntime-web/wasm").InferenceSession;

interface Engine {
  ort: Ort;
  session: Session;
}

let enginePromise: Promise<Engine> | null = null;

function absolute(path: string): string {
  return new URL(withBase(path), window.location.href).href;
}

/** Downloads the model, reporting progress as 0..1. */
async function fetchModel(onProgress?: (ratio: number) => void): Promise<Uint8Array> {
  const response = await fetch(absolute(MODEL_PATH));
  if (!response.ok || !response.body) throw new Error(`Model request failed (${response.status}).`);

  const total = Number(response.headers.get("content-length")) || MODEL_BYTES;
  const reader = response.body.getReader();
  const chunks: Uint8Array[] = [];
  let received = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    received += value.length;
    onProgress?.(Math.min(1, received / total));
  }

  const bytes = new Uint8Array(received);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.length;
  }
  return bytes;
}

/** Loads (once) the runtime and the model; later calls reuse the same session. */
export function loadEngine(onProgress?: (ratio: number) => void): Promise<Engine> {
  if (!enginePromise) {
    enginePromise = (async () => {
      const ort = await import("onnxruntime-web/wasm");
      ort.env.wasm.numThreads = 1;
      ort.env.wasm.proxy = false;
      ort.env.wasm.wasmPaths = absolute(ORT_DIR);

      const model = await fetchModel(onProgress);
      const session = await ort.InferenceSession.create(model, {
        executionProviders: ["wasm"],
        graphOptimizationLevel: "all",
      });
      return { ort, session };
    })().catch((error) => {
      // Let the next press try again instead of caching the failure.
      enginePromise = null;
      throw error;
    });
  }
  return enginePromise;
}

/** Size the model sees: short side ~512, long side capped, both multiples of 32. */
export function modelInputSize(width: number, height: number): { width: number; height: number } {
  let scale = MODEL_SHORT_SIDE / Math.min(width, height);
  scale = Math.min(scale, MODEL_LONG_SIDE_MAX / Math.max(width, height));
  const snap = (value: number) =>
    Math.max(MODEL_SIDE_MULTIPLE, Math.round((value * scale) / MODEL_SIDE_MULTIPLE) * MODEL_SIDE_MULTIPLE);
  return { width: snap(width), height: snap(height) };
}

/** Size of the exported image: the original, scaled down only if it is huge. */
export function outputSize(width: number, height: number): { width: number; height: number } {
  const scale = Math.min(1, MAX_OUTPUT_SIDE / Math.max(width, height));
  return { width: Math.round(width * scale), height: Math.round(height * scale) };
}

function makeCanvas(width: number, height: number): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

/** Runs MODNet on the image and returns it as a PNG with the background cut out.
 * `coverage` is the share of the picture that was kept, from 0 to 1. */
export async function removeBackground(
  engine: Engine,
  image: ImageBitmap
): Promise<{ blob: Blob; coverage: number }> {
  const { ort, session } = engine;
  const input = modelInputSize(image.width, image.height);
  const out = outputSize(image.width, image.height);

  // 1. Image -> normalised planar RGB tensor (the model expects (x/255 - 0.5)/0.5).
  const small = makeCanvas(input.width, input.height);
  const smallCtx = small.getContext("2d", { willReadFrequently: true });
  if (!smallCtx) throw new Error("Canvas 2D is not available.");
  smallCtx.imageSmoothingQuality = "high";
  smallCtx.drawImage(image, 0, 0, input.width, input.height);
  const pixels = smallCtx.getImageData(0, 0, input.width, input.height).data;
  const plane = input.width * input.height;
  const tensorData = new Float32Array(3 * plane);
  for (let i = 0; i < plane; i++) {
    tensorData[i] = pixels[i * 4] / 127.5 - 1;
    tensorData[plane + i] = pixels[i * 4 + 1] / 127.5 - 1;
    tensorData[2 * plane + i] = pixels[i * 4 + 2] / 127.5 - 1;
  }

  // 2. Inference: the result is a matte (0 = background, 1 = person) of the same size.
  const results = await session.run({
    [session.inputNames[0]]: new ort.Tensor("float32", tensorData, [1, 3, input.height, input.width]),
  });
  const matte = results[session.outputNames[0]].data as Float32Array;

  // 3. Matte -> alpha channel of a small canvas, then stretched over the full image
  //    with "destination-in", which keeps the original pixels only where alpha is set.
  const alpha = smallCtx.createImageData(input.width, input.height);
  let kept = 0;
  for (let i = 0; i < plane; i++) {
    if (matte[i] > 0.5) kept += 1;
    alpha.data[i * 4] = 255;
    alpha.data[i * 4 + 1] = 255;
    alpha.data[i * 4 + 2] = 255;
    alpha.data[i * 4 + 3] = Math.round(Math.min(1, Math.max(0, matte[i])) * 255);
  }
  smallCtx.putImageData(alpha, 0, 0);

  const result = makeCanvas(out.width, out.height);
  const ctx = result.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D is not available.");
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(image, 0, 0, out.width, out.height);
  ctx.globalCompositeOperation = "destination-in";
  ctx.drawImage(small, 0, 0, out.width, out.height);

  const blob = await new Promise<Blob>((resolve, reject) => {
    result.toBlob((value) => (value ? resolve(value) : reject(new Error("PNG export failed."))), "image/png");
  });
  return { blob, coverage: kept / plane };
}
