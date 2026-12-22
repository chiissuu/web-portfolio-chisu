import { useCallback, useEffect, useRef, useState } from "react";
import type { BackgroundRemoverContent } from "../../lib/content-types";
import { FILE_INPUT_ACCEPT } from "../../lib/backgroundRemover/constants";
import { isHeic } from "../../lib/isHeic";
import { loadEngine, removeBackground } from "../../lib/backgroundRemover/engine";
import { buildOutputFileName, validateImageFile } from "../../lib/backgroundRemover/utils";
import DropZone from "../VideoConverter/DropZone";
import videoStyles from "../VideoConverter/video-converter.module.css";
import styles from "./background-remover.module.css";

interface BackgroundRemoverProps {
  copy: BackgroundRemoverContent;
}

type Stage = "idle" | "ready" | "loading-engine" | "processing" | "done";

interface Note {
  kind: "error" | "warning";
  text: string;
}

// Below this share of the picture kept, the PNG is practically empty.
const MIN_COVERAGE = 0.005;
const BUSY_STAGES: readonly Stage[] = ["loading-engine", "processing"];
const EXAMPLE = { src: "/assets/examples/portrait.jpg", name: "portrait.jpg" };

export default function BackgroundRemover({ copy }: BackgroundRemoverProps) {
  const [stage, setStage] = useState<Stage>("idle");
  const [note, setNote] = useState<Note | null>(null);
  const [originalUrl, setOriginalUrl] = useState<string | null>(null);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState("");
  const [modelRatio, setModelRatio] = useState<number | null>(null);
  const [foundPerson, setFoundPerson] = useState(true);

  const bitmapRef = useRef<ImageBitmap | null>(null);
  // Invalidates late results after a reset or a new selection.
  const operationRef = useRef(0);
  const busyRef = useRef(false);

  // Object URLs are revoked when replaced and on unmount.
  useEffect(() => () => {
    if (originalUrl) URL.revokeObjectURL(originalUrl);
  }, [originalUrl]);
  useEffect(() => () => {
    if (resultUrl) URL.revokeObjectURL(resultUrl);
  }, [resultUrl]);
  useEffect(() => () => {
    operationRef.current += 1;
    bitmapRef.current?.close();
  }, []);

  const clearImage = useCallback(() => {
    bitmapRef.current?.close();
    bitmapRef.current = null;
    setOriginalUrl(null);
    setResultUrl(null);
    setModelRatio(null);
  }, []);

  const handleFileSelected = useCallback(
    async (file: File) => {
      if (busyRef.current) return;
      const operation = ++operationRef.current;
      setNote(null);
      clearImage();
      setStage("idle");

      if (isHeic(file)) {
        setNote({ kind: "error", text: copy.errors.heic });
        return;
      }

      const check = validateImageFile(file);
      if (!check.ok && check.errorKey) {
        setNote({ kind: "error", text: copy.errors[check.errorKey] });
        return;
      }

      try {
        // "from-image" applies the photo's EXIF rotation, so phone photos are not sideways.
        const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
        if (operation !== operationRef.current) {
          bitmap.close();
          return;
        }
        bitmapRef.current = bitmap;
        setOriginalUrl(URL.createObjectURL(file));
        setFileName(buildOutputFileName(file.name, copy.fileSuffix));
        setStage("ready");
      } catch {
        if (operation === operationRef.current) {
          setNote({ kind: "error", text: copy.errors.decodeFailed });
        }
      }
    },
    [clearImage, copy.errors, copy.fileSuffix]
  );

  const handleRemove = useCallback(async () => {
    const bitmap = bitmapRef.current;
    if (!bitmap || busyRef.current) return;
    busyRef.current = true;
    const operation = ++operationRef.current;
    setNote(null);
    setModelRatio(null);
    setStage("loading-engine");

    // Which phase failed decides the message; a local variable, not state, so
    // the catch block never reads a stale closure value.
    let phase: "loading-engine" | "processing" = "loading-engine";
    try {
      const engine = await loadEngine(setModelRatio);
      if (operation !== operationRef.current) return;
      phase = "processing";
      setStage("processing");
      // Let the browser paint the "processing" state: inference blocks this thread.
      await new Promise<void>((resolve) => requestAnimationFrame(() => setTimeout(resolve, 30)));
      if (operation !== operationRef.current) return;

      const { blob, coverage } = await removeBackground(engine, bitmap);
      if (operation !== operationRef.current) return;
      setFoundPerson(coverage >= MIN_COVERAGE);
      setResultUrl(URL.createObjectURL(blob));
      setStage("done");
    } catch {
      if (operation !== operationRef.current) return;
      setStage("ready");
      setNote({
        kind: "error",
        text: phase === "loading-engine" ? copy.errors.engineLoadFailed : copy.errors.processingFailed,
      });
    } finally {
      busyRef.current = false;
    }
  }, [copy.errors]);

  const handleReset = useCallback(() => {
    if (busyRef.current) return;
    operationRef.current += 1;
    clearImage();
    setNote(null);
    setStage("idle");
  }, [clearImage]);

  const isBusy = BUSY_STAGES.includes(stage);
  const percent = modelRatio !== null && stage === "loading-engine" ? Math.round(modelRatio * 100) : null;

  return (
    <div className={videoStyles.root}>
      {note && (
        <p className={`glass-panel ${videoStyles.notice}`} role="status" aria-live="assertive">
          <span className={videoStyles.noticeMark}>
            {note.kind === "error" ? copy.labels.error : copy.labels.warning}
          </span>
          {note.text}
        </p>
      )}

      {stage === "idle" && (
        <DropZone copy={copy.dropzone} onFileSelected={handleFileSelected} accept={FILE_INPUT_ACCEPT} example={EXAMPLE} />
      )}

      {stage !== "idle" && originalUrl && (
        <div className={styles.previews}>
          <figure className={styles.figure}>
            <figcaption className={styles.caption}>{copy.preview.original}</figcaption>
            <div className={styles.frame}>
              <img src={originalUrl} alt={copy.preview.original} className={styles.image} />
            </div>
          </figure>

          {resultUrl && (
            <figure className={styles.figure}>
              <figcaption className={styles.caption}>{copy.preview.result}</figcaption>
              <div className={`${styles.frame} ${styles.checkerboard}`}>
                <img src={resultUrl} alt={copy.preview.result} className={styles.image} />
              </div>
            </figure>
          )}
        </div>
      )}

      {stage === "ready" && (
        <div className={videoStyles.actionsRow}>
          <button type="button" className="rd-btn rd-btn-primary" onClick={handleRemove}>
            {copy.actions.remove}
          </button>
          <button type="button" className="rd-btn rd-btn-ghost" onClick={handleReset}>
            {copy.actions.reset}
          </button>
        </div>
      )}

      {isBusy && (
        <div className={`glass-panel ${videoStyles.progressPanel}`}>
          <div className={videoStyles.progressHeader}>
            <p role="status" aria-live="polite">
              {stage === "loading-engine" ? copy.status.loadingEngine : copy.status.processing}
            </p>
            {percent !== null && <span className={videoStyles.progressPercent}>{percent}%</span>}
          </div>
          <progress
            className={videoStyles.progressBar}
            value={percent ?? undefined}
            max={100}
            aria-label={stage === "loading-engine" ? copy.status.loadingEngine : copy.status.processing}
          />
        </div>
      )}

      {stage === "done" && resultUrl && (
        <div className={`glass-panel ${videoStyles.resultPanel}`}>
          <p role="status" aria-live="polite">
            {foundPerson ? copy.status.done : copy.status.nothingFound}
          </p>
          <div className={videoStyles.actionsRow}>
            <a className={`rd-btn ${foundPerson ? "rd-btn-primary" : "rd-btn-ghost"}`} href={resultUrl} download={fileName}>
              {copy.actions.download}
            </a>
            <button type="button" className={`rd-btn ${foundPerson ? "rd-btn-ghost" : "rd-btn-primary"}`} onClick={handleReset}>
              {copy.actions.reset}
            </button>
          </div>
        </div>
      )}

      <p className={styles.credits}>{copy.credits}</p>
    </div>
  );
}
