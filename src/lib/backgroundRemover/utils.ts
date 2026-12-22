import { ACCEPTED_IMAGE_TYPES, MAX_FILE_SIZE_BYTES } from "./constants";

export type ImageErrorKey = "tooLarge" | "unsupportedFormat" | "emptyFile";

const ACCEPTED_EXTENSIONS = ["jpg", "jpeg", "png", "webp"];

/** Basic checks on the selected file, before decoding it. */
export function validateImageFile(file: File): { ok: boolean; errorKey?: ImageErrorKey } {
  if (file.size === 0) return { ok: false, errorKey: "emptyFile" };
  if (file.size > MAX_FILE_SIZE_BYTES) return { ok: false, errorKey: "tooLarge" };

  const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
  const typeOk = (ACCEPTED_IMAGE_TYPES as readonly string[]).includes(file.type);
  // Some systems report an empty MIME type; then the extension decides.
  const extensionOk = file.type === "" && ACCEPTED_EXTENSIONS.includes(extension);
  if (!typeOk && !extensionOk) return { ok: false, errorKey: "unsupportedFormat" };
  return { ok: true };
}

/** "photo.jpg" -> "photo-sin-fondo.png" (the suffix comes from the page's language). */
export function buildOutputFileName(originalName: string, suffix: string): string {
  const base = originalName.replace(/\.[^.]+$/, "").trim() || "imagen";
  return `${base}-${suffix}.png`;
}
