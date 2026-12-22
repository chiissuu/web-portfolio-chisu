// Limits and file locations of the background remover. Keep the UI copy that
// repeats these numbers (`site.js`: `backgroundRemover.dropzone.hint`,
// `.intro` and `.status.loadingEngine`) in sync if they change.

/** Hard cap on the input file's size. */
export const MAX_FILE_SIZE_BYTES = 20 * 1024 * 1024; // 20 MB

/** Longest side of the exported PNG. Bigger photos are scaled down so the
 * canvas never exhausts the memory of a phone. */
export const MAX_OUTPUT_SIDE = 4096;

/** Formats the picker offers and the code accepts. Same list in both places;
 * the real check is `validateImageFile`, the `accept` attribute is only a hint. */
export const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;
export const FILE_INPUT_ACCEPT = ".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp";

/** MODNet (Apache-2.0), the 8-bit quantized ONNX export by Xenova — 6.6 MB
 * instead of 25.9 MB, and on a hard test (white clothes on a gold background)
 * its matte matches the full model within 0.2 points of IoU (95.7 % vs 95.9 %).
 * Self-hosted in `public/models/modnet/`; the site's CSP only allows its own
 * origin, so nothing is fetched from Hugging Face. */
export const MODEL_PATH = "/models/modnet/model_quantized.onnx";
/** Used for the progress bar when the server does not send `Content-Length`. */
export const MODEL_BYTES = 6_632_188;

/** Folder with the ONNX Runtime Web WebAssembly files, copied from
 * `node_modules/onnxruntime-web` by `scripts/copy-ort-runtime.mjs`. */
export const ORT_DIR = "/ort/";

/** MODNet takes the image resized so its short side is ~512 px, and both sides
 * must be multiples of 32. The long side is bounded to keep inference quick. */
export const MODEL_SHORT_SIDE = 512;
export const MODEL_LONG_SIDE_MAX = 1280;
export const MODEL_SIDE_MULTIPLE = 32;
