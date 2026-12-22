import { useEffect, useRef, useState } from "react";
import { isHeic } from "../../lib/isHeic";
import { cleanImage, type CleanResult } from "../../lib/metadataRemover/clean";
import type { MetadataRemoverCopy } from "../../lib/metadataRemover/types";
import { formatBytes } from "../../lib/videoConverter/utils";
import DropZone from "../VideoConverter/DropZone";
import videoStyles from "../VideoConverter/video-converter.module.css";
import styles from "./metadata-remover.module.css";

const MAX_BYTES = 50 * 1024 * 1024;
const ACCEPT = ".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp";
const EXTENSIONS = { jpeg: "jpg", png: "png", webp: "webp" } as const;
const EXAMPLE = { src: "/assets/examples/street.jpg", name: "street.jpg" };

interface Cleaned {
  result: CleanResult;
  url: string;
  name: string;
  /** The clean copy was read again and nothing was found in it. */
  verified: boolean;
}

export default function MetadataRemover({ copy }: { copy: MetadataRemoverCopy }) {
  const [cleaned, setCleaned] = useState<Cleaned | null>(null);
  const [error, setError] = useState<string | null>(null);
  // Invalidates a late result after a reset or a new selection.
  const operationRef = useRef(0);

  useEffect(() => () => {
    if (cleaned) URL.revokeObjectURL(cleaned.url);
  }, [cleaned]);

  const handleFile = async (file: File) => {
    const operation = ++operationRef.current;
    setError(null);
    setCleaned(null);
    if (isHeic(file)) return setError(copy.errors.heic);
    if (file.size > MAX_BYTES) return setError(copy.errors.tooLarge);

    try {
      const result = cleanImage(new Uint8Array(await file.arrayBuffer()));
      if (operation !== operationRef.current) return;
      const extension = EXTENSIONS[result.kind];
      const base = file.name.replace(/\.[^.]+$/, "").trim() || "imagen";
      setCleaned({
        result,
        url: URL.createObjectURL(new Blob([result.data], { type: `image/${result.kind}` })),
        name: `${base}-${copy.fileSuffix}.${extension}`,
        verified: cleanImage(result.data).findings.length === 0,
      });
    } catch (cause) {
      if (operation !== operationRef.current) return;
      const unsupported = cause instanceof Error && cause.message === "unsupported";
      setError(unsupported ? copy.errors.unsupportedFormat : copy.errors.damaged);
    }
  };

  const reset = () => {
    operationRef.current += 1;
    setCleaned(null);
    setError(null);
  };

  const findings = cleaned?.result.findings ?? [];

  return (
    <div className={videoStyles.root}>
      {error && (
        <p className={`glass-panel ${videoStyles.notice}`} role="status" aria-live="assertive">
          <span className={videoStyles.noticeMark}>{copy.labels.error}</span>
          {error}
        </p>
      )}

      {!cleaned && <DropZone copy={copy.dropzone} onFileSelected={handleFile} accept={ACCEPT} example={EXAMPLE} />}

      {cleaned && (
        <>
          <div className={`glass-panel ${videoStyles.resultPanel}`}>
            <p role="status" aria-live="polite">
              {findings.length ? copy.found : copy.nothingFound}
            </p>

            <div className={videoStyles.actionsRow}>
              {findings.length > 0 && (
                <a className="rd-btn rd-btn-primary" href={cleaned.url} download={cleaned.name}>
                  {copy.actions.download}
                </a>
              )}
              <button type="button" className="rd-btn rd-btn-ghost" onClick={reset}>
                {copy.actions.reset}
              </button>
            </div>

            {findings.length > 0 && cleaned.verified && <p className={styles.ok}>{copy.verified}</p>}
            {findings.length > 0 && cleaned.result.keptOrientation && (
              <p className={styles.note}>{copy.orientationKept}</p>
            )}

            {findings.length > 0 && (
              <dl className={styles.list}>
                {findings.map((finding) => (
                  <div key={finding.key} className={styles.row}>
                    <dt>{copy.findings[finding.key]}</dt>
                    <dd>{finding.bytes ? formatBytes(finding.bytes) : finding.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>

          <figure className={styles.figure}>
            <img src={cleaned.url} alt={copy.preview} className={styles.image} />
          </figure>
        </>
      )}
    </div>
  );
}
