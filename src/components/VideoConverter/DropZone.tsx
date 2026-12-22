import { useEffect, useId, useState } from "react";
import type { ChangeEvent, DragEvent } from "react";
import type { VideoConverterDropzoneCopy } from "../../lib/content-types";
import { withBase } from "../../lib/paths.js";
import { FILE_INPUT_ACCEPT } from "../../lib/videoConverter/constants";
import styles from "./video-converter.module.css";

interface DropZoneProps {
  copy: VideoConverterDropzoneCopy;
  onFileSelected: (file: File) => void;
  disabled?: boolean;
  /** `accept` of the native file input (a hint for the picker); defaults to videos. */
  accept?: string;
  /** A file of ours to try the tool with, under public/assets/examples/. */
  example?: { src: string; name: string };
}

export default function DropZone({
  copy,
  onFileSelected,
  disabled = false,
  accept = FILE_INPUT_ACCEPT,
  example,
}: DropZoneProps) {
  const inputId = useId();
  const [isDragActive, setIsDragActive] = useState(false);
  const [exampleState, setExampleState] = useState<"idle" | "loading" | "failed">("idle");

  // Ctrl+V with an image (a screenshot, say), where the tool offers it.
  useEffect(() => {
    if (!copy.paste || disabled) return;
    const handlePaste = (event: ClipboardEvent) => {
      const file = event.clipboardData?.files?.[0];
      if (!file) return;
      event.preventDefault();
      onFileSelected(file);
    };
    window.addEventListener("paste", handlePaste);
    return () => window.removeEventListener("paste", handlePaste);
  }, [copy.paste, disabled, onFileSelected]);

  // Only downloaded when asked for, and then treated like a file of the visitor.
  const handleExample = async () => {
    if (!example) return;
    setExampleState("loading");
    try {
      const response = await fetch(withBase(example.src));
      if (!response.ok) throw new Error(`Example request failed (${response.status}).`);
      const blob = await response.blob();
      setExampleState("idle");
      onFileSelected(new File([blob], example.name, { type: blob.type }));
    } catch {
      setExampleState("failed");
    }
  };

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    if (!disabled) setIsDragActive(true);
  };

  const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragActive(false);
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragActive(false);
    if (disabled) return;
    const file = event.dataTransfer.files?.[0];
    if (file) onFileSelected(file);
  };

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    // Reset so selecting the exact same file again still fires `onChange`.
    event.target.value = "";
    if (file) onFileSelected(file);
  };

  return (
    <div
      className={`glass-panel ${styles.dropzone} ${isDragActive ? styles.dropzoneActive : ""}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      data-disabled={disabled || undefined}
    >
      <p className={styles.dropzoneLabel}>
        {isDragActive ? copy.dragActive : copy.label}
      </p>
      <p className={styles.dropzoneHint}>{copy.hint}</p>
      {copy.paste && <p className={`${styles.dropzoneHint} ${styles.pasteHint}`}>{copy.paste}</p>}
      <div className={styles.dropzoneActions}>
        <label className={`rd-btn rd-btn-primary ${styles.fileInputLabel}`} htmlFor={inputId}>
          {copy.button}
          <input
            id={inputId}
            className={styles.hiddenFileInput}
            type="file"
            accept={accept}
            disabled={disabled}
            onChange={handleInputChange}
          />
        </label>
        {example && (
          <button
            type="button"
            className="rd-btn rd-btn-ghost"
            onClick={handleExample}
            disabled={disabled || exampleState === "loading"}
            aria-busy={exampleState === "loading"}
          >
            {copy.example}
          </button>
        )}
      </div>
      {exampleState === "failed" && (
        <p className={styles.dropzoneHint} role="alert">
          {copy.exampleError}
        </p>
      )}
    </div>
  );
}
