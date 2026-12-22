import { useEffect, useId, useRef, useState } from "react";
import {
  compressImage,
  EXTENSIONS,
  MAX_SIDE_CHOICES,
  type OutputFormat,
} from "../../lib/imageCompressor/compress";
import { isHeic } from "../../lib/isHeic";
import type { ImageCompressorCopy } from "../../lib/imageCompressor/types";
import { formatBytes } from "../../lib/videoConverter/utils";
import DropZone from "../VideoConverter/DropZone";
import videoStyles from "../VideoConverter/video-converter.module.css";
import CompareView from "./CompareView";
import styles from "./image-compressor.module.css";

const MAX_BYTES = 50 * 1024 * 1024;
const ACCEPT = ".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp";
const TYPES = ["image/jpeg", "image/png", "image/webp"];
const EXAMPLE = { src: "/assets/examples/macaw.jpg", name: "macaw.jpg" };

interface Source {
  bitmap: ImageBitmap;
  /** The original file, for the "before" side. */
  url: string;
  name: string;
  size: number;
}

interface Output {
  url: string;
  size: number;
  width: number;
  height: number;
  format: OutputFormat;
}

// Safari (and so every iPhone browser) cannot write WebP from a canvas.
const canWriteWebp = () => document.createElement("canvas").toDataURL("image/webp").startsWith("data:image/webp");

export default function ImageCompressor({ copy }: { copy: ImageCompressorCopy }) {
  const [source, setSource] = useState<Source | null>(null);
  const [output, setOutput] = useState<Output | null>(null);
  const [webpAvailable] = useState(canWriteWebp);
  const [format, setFormat] = useState<OutputFormat>(webpAvailable ? "webp" : "jpeg");
  const [quality, setQuality] = useState(80);
  const [maxSide, setMaxSide] = useState(0);
  const [working, setWorking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // Invalidates a late result after a reset or a new selection.
  const operationRef = useRef(0);
  const ids = { format: useId(), quality: useId(), size: useId() };

  useEffect(() => () => {
    source?.bitmap.close();
    if (source) URL.revokeObjectURL(source.url);
  }, [source]);
  useEffect(() => () => {
    if (output) URL.revokeObjectURL(output.url);
  }, [output]);

  // Every change of image or setting produces a new file. The short wait keeps
  // the quality slider from encoding at each step.
  useEffect(() => {
    if (!source) return;
    let cancelled = false;
    setWorking(true);
    setError(null);
    const timer = setTimeout(async () => {
      try {
        const result = await compressImage(source.bitmap, { format, quality, maxSide });
        if (cancelled) return;
        const { blob, width, height } = result;
        const url = URL.createObjectURL(blob);
        // Decoded before it is shown, so the preview does not blink.
        const image = new Image();
        image.src = url;
        await image.decode().catch(() => {});
        if (cancelled) return URL.revokeObjectURL(url);
        setOutput({ url, size: blob.size, width, height, format });
      } catch (cause) {
        if (cancelled) return;
        setOutput(null);
        const unsupported = cause instanceof Error && cause.message === "unsupported-output";
        setError(unsupported ? copy.errors.unsupportedOutput : copy.errors.failed);
      }
      setWorking(false);
    }, 120);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [source, format, quality, maxSide, copy.errors]);

  const handleFile = async (file: File) => {
    const operation = ++operationRef.current;
    setError(null);
    if (isHeic(file)) return setError(copy.errors.heic);
    if (file.size > MAX_BYTES) return setError(copy.errors.tooLarge);
    if (file.type && !TYPES.includes(file.type)) return setError(copy.errors.unsupportedFormat);
    try {
      // "from-image" applies the photo's EXIF rotation, so phone photos are not sideways.
      const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
      if (operation !== operationRef.current) return bitmap.close();
      setOutput(null);
      setSource({ bitmap, url: URL.createObjectURL(file), name: file.name, size: file.size });
    } catch {
      if (operation === operationRef.current) setError(copy.errors.decodeFailed);
    }
  };

  const reset = () => {
    operationRef.current += 1;
    setSource(null);
    setOutput(null);
    setError(null);
    setWorking(false);
  };

  const saved = source && output ? Math.round((1 - output.size / source.size) * 100) : 0;
  const base = source?.name.replace(/\.[^.]+$/, "").trim() || "imagen";

  return (
    <div className={videoStyles.root}>
      {error && (
        <p className={`glass-panel ${videoStyles.notice}`} role="status" aria-live="assertive">
          <span className={videoStyles.noticeMark}>{copy.labels.error}</span>
          {error}
        </p>
      )}

      {!source && <DropZone copy={copy.dropzone} onFileSelected={handleFile} accept={ACCEPT} example={EXAMPLE} />}

      {source && (
        <>
          <CompareView
            beforeUrl={source.url}
            afterUrl={output?.url ?? source.url}
            beforeLabel={`${copy.result.before} · ${formatBytes(source.size)}`}
            afterLabel={`${copy.result.after} · ${output ? formatBytes(output.size) : "—"}`}
            alt={copy.preview}
            sliderLabel={copy.compare.slider}
            zoomLabel={copy.compare.zoom}
          />

          <div className={styles.settings}>
            <div className="rd-field">
              <label htmlFor={ids.format}>{copy.settings.format}</label>
              <select id={ids.format} value={format} onChange={(e) => setFormat(e.target.value as OutputFormat)}>
                {webpAvailable && <option value="webp">WebP</option>}
                <option value="jpeg">JPG</option>
                <option value="png">PNG</option>
              </select>
            </div>
            <div className="rd-field">
              <label htmlFor={ids.size}>{copy.settings.size}</label>
              <select id={ids.size} value={maxSide} onChange={(e) => setMaxSide(Number(e.target.value))}>
                {MAX_SIDE_CHOICES.map((side) => (
                  <option key={side} value={side}>
                    {side ? copy.settings.longestSide.replace("{n}", String(side)) : copy.settings.originalSize}
                  </option>
                ))}
              </select>
            </div>
            {format !== "png" && (
              <div className={styles.quality}>
                <label htmlFor={ids.quality}>
                  {copy.settings.quality}: <strong>{quality}</strong>
                </label>
                <input
                  id={ids.quality}
                  type="range"
                  min={40}
                  max={100}
                  step={1}
                  value={quality}
                  onChange={(e) => setQuality(Number(e.target.value))}
                />
              </div>
            )}
          </div>
          {format !== "webp" && <p className={styles.hint}>{copy.hints[format]}</p>}

          <div className={`glass-panel ${styles.summary}`}>
            <p className={styles.weights} role="status" aria-live="polite" aria-busy={working}>
              {formatBytes(source.size)} → {output ? formatBytes(output.size) : "—"}
              <span className={saved > 0 ? styles.ok : styles.pixels}>
                {working || !output
                  ? error
                    ? ""
                    : copy.working
                  : saved > 0
                    ? copy.result.smaller.replace("{n}", String(saved))
                    : saved < 0
                      ? copy.result.bigger.replace("{n}", String(-saved))
                      : copy.result.same}
              </span>
              {output && (
                <span className={styles.pixels}>
                  {source.bitmap.width} × {source.bitmap.height} → {output.width} × {output.height} px
                </span>
              )}
            </p>

            <div className={videoStyles.actionsRow}>
              {output && !working && (
                <a
                  className="rd-btn rd-btn-primary"
                  href={output.url}
                  download={`${base}.${EXTENSIONS[output.format]}`}
                >
                  {copy.actions.download}
                </a>
              )}
              <button type="button" className="rd-btn rd-btn-ghost" onClick={reset}>
                {copy.actions.reset}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
