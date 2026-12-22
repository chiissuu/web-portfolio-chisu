// Compresses or converts an image with the browser's own canvas: nothing to
// download and nothing leaves the device. A side effect of drawing on a canvas
// is that the new file carries none of the original metadata.

export type OutputFormat = "webp" | "jpeg" | "png";

export interface CompressOptions {
  format: OutputFormat;
  /** 40–100. Ignored for PNG, which is lossless. */
  quality: number;
  /** Longest side in pixels; 0 keeps the original size. */
  maxSide: number;
}

/** Bigger images are scaled down so the canvas does not run out of memory. */
export const HARD_MAX_SIDE = 8192;
export const MAX_SIDE_CHOICES = [0, 2560, 1920, 1280, 800] as const;
export const EXTENSIONS: Record<OutputFormat, string> = { webp: "webp", jpeg: "jpg", png: "png" };

export function outputSize(width: number, height: number, maxSide: number) {
  const limit = Math.min(maxSide || HARD_MAX_SIDE, HARD_MAX_SIDE);
  const scale = Math.min(1, limit / Math.max(width, height));
  return { width: Math.max(1, Math.round(width * scale)), height: Math.max(1, Math.round(height * scale)) };
}

export async function compressImage(bitmap: ImageBitmap, options: CompressOptions) {
  const { width, height } = outputSize(bitmap.width, bitmap.height, options.maxSide);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("failed");

  if (options.format === "jpeg") {
    // JPG has no transparency; without this it would come out black.
    context.fillStyle = "#fff";
    context.fillRect(0, 0, width, height);
  }
  context.imageSmoothingQuality = "high";
  context.drawImage(bitmap, 0, 0, width, height);

  const type = `image/${options.format}`;
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, options.quality / 100));
  if (!blob) throw new Error("failed");
  // A browser that cannot write a format silently hands back a PNG.
  if (blob.type !== type) throw new Error("unsupported-output");
  return { blob, width, height };
}
