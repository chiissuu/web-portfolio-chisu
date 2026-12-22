import { useEffect, useId, useRef, useState } from "react";
import { drawMaster, HTML_SNIPPET, makeIconFiles, reduce, type IconStyle } from "../../lib/favicon/make";
import type { FaviconGeneratorCopy } from "../../lib/favicon/types";
import { isHeic } from "../../lib/isHeic";
import { zip } from "../../lib/zip";
import DropZone from "../VideoConverter/DropZone";
import videoStyles from "../VideoConverter/video-converter.module.css";
import form from "../toolForm.module.css";
import styles from "./favicon-generator.module.css";

const MAX_BYTES = 20 * 1024 * 1024;
const ACCEPT = ".png,.jpg,.jpeg,.webp,.svg,image/png,image/jpeg,image/webp,image/svg+xml";
const TYPES = ["image/png", "image/jpeg", "image/webp", "image/svg+xml"];
const EXAMPLE = { src: "/assets/examples/logo.svg", name: "logo.svg" };
/** Sizes shown in the preview: tab, taskbar, and phone home screen. */
const PREVIEWS = [16, 32, 48, 180];

export default function FaviconGenerator({ copy }: { copy: FaviconGeneratorCopy }) {
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [error, setError] = useState("");
  const [style, setStyle] = useState<IconStyle>({ background: null, padding: 0, radius: 0, crop: false });
  const [colour, setColour] = useState("#ffffff");
  const [files, setFiles] = useState<{ zip: string; ico: string } | null>(null);
  const [previews, setPreviews] = useState<string[]>([]);
  const [status, setStatus] = useState("");
  const operationRef = useRef(0);
  const id = useId();

  // Every change of picture or style makes the files again.
  useEffect(() => {
    if (!image) return;
    let cancelled = false;
    const made: string[] = [];
    (async () => {
      const master = drawMaster(image, style);
      setPreviews(PREVIEWS.map((size) => reduce(master, size).toDataURL("image/png")));
      const icons = await makeIconFiles(image, style);
      if (cancelled) return;
      made.push(URL.createObjectURL(zip(icons)));
      made.push(URL.createObjectURL(new Blob([icons[0].data as BlobPart], { type: icons[0].type })));
      setFiles({ zip: made[0], ico: made[1] });
    })().catch(() => !cancelled && setError(copy.errors.failed));
    return () => {
      cancelled = true;
      made.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [image, style, copy.errors.failed]);

  const handleFile = async (file: File) => {
    const operation = ++operationRef.current;
    setError("");
    setStatus("");
    if (isHeic(file)) return setError(copy.errors.heic);
    if (file.size > MAX_BYTES) return setError(copy.errors.tooLarge);
    const type = file.type || (/\.svg$/i.test(file.name) ? "image/svg+xml" : "");
    if (type && !TYPES.includes(type)) return setError(copy.errors.unsupportedFormat);
    // An <img> (not createImageBitmap) also reads SVG.
    const url = URL.createObjectURL(type ? new Blob([file], { type }) : file);
    const next = new Image();
    next.src = url;
    try {
      await next.decode();
      if (operation === operationRef.current) setImage(next);
    } catch {
      if (operation === operationRef.current) setError(copy.errors.decodeFailed);
    } finally {
      URL.revokeObjectURL(url);
    }
  };

  const reset = () => {
    operationRef.current += 1;
    setImage(null);
    setFiles(null);
    setPreviews([]);
    setError("");
    setStatus("");
  };

  const copySnippet = async () => {
    try {
      await navigator.clipboard.writeText(HTML_SNIPPET);
      setStatus(copy.copied);
    } catch {
      setStatus(copy.copyFailed);
    }
  };

  return (
    <div className={videoStyles.root}>
      {error && (
        <p className={`glass-panel ${videoStyles.notice}`} role="status" aria-live="assertive">
          <span className={videoStyles.noticeMark}>{copy.labels.error}</span>
          {error}
        </p>
      )}

      {!image && <DropZone copy={copy.dropzone} onFileSelected={handleFile} accept={ACCEPT} example={EXAMPLE} />}

      {image && (
        <>
          <div className={`glass-panel ${form.panel}`}>
            {previews.length > 0 && (
              <>
                <div className={styles.tab} translate="no">
                  <img src={previews[1]} alt="" width="16" height="16" />
                  <span>{copy.tabTitle}</span>
                </div>
                <div className={styles.sizes}>
                  {previews.map((source, index) => (
                    <figure key={PREVIEWS[index]}>
                      <img src={source} alt={`${copy.preview} ${PREVIEWS[index]} px`} width={Math.min(PREVIEWS[index], 90)} height={Math.min(PREVIEWS[index], 90)} />
                      <figcaption>{PREVIEWS[index]} px</figcaption>
                    </figure>
                  ))}
                </div>
              </>
            )}
          </div>

          <div className={form.fields}>
            <label className={form.range} htmlFor={`${id}-padding`}>
              <span>
                {copy.padding}: <strong>{Math.round(style.padding * 100)}%</strong>
              </span>
              <input id={`${id}-padding`} type="range" min={0} max={25} value={Math.round(style.padding * 100)} onChange={(event) => setStyle({ ...style, padding: Number(event.target.value) / 100 })} />
            </label>
            <label className={form.range} htmlFor={`${id}-radius`}>
              <span>
                {copy.radius}: <strong>{Math.round(style.radius * 100)}%</strong>
              </span>
              <input id={`${id}-radius`} type="range" min={0} max={50} value={Math.round(style.radius * 100)} onChange={(event) => setStyle({ ...style, radius: Number(event.target.value) / 100 })} />
            </label>
          </div>
          <div className={videoStyles.actionsRow}>
            <label className={form.check}>
              <input type="checkbox" checked={style.background !== null} onChange={(event) => setStyle({ ...style, background: event.target.checked ? colour : null })} />
              {copy.background}
            </label>
            <input
              type="color"
              aria-label={copy.backgroundColour}
              value={colour}
              onChange={(event) => {
                setColour(event.target.value);
                setStyle({ ...style, background: event.target.value });
              }}
            />
            <label className={form.check}>
              <input type="checkbox" checked={style.crop} onChange={(event) => setStyle({ ...style, crop: event.target.checked })} />
              {copy.crop}
            </label>
          </div>

          <div className={videoStyles.actionsRow}>
            {files && (
              <>
                <a className="rd-btn rd-btn-primary" href={files.zip} download="favicons.zip">
                  {copy.actions.zip}
                </a>
                <a className="rd-btn rd-btn-ghost" href={files.ico} download="favicon.ico">
                  {copy.actions.ico}
                </a>
              </>
            )}
            <button type="button" className="rd-btn rd-btn-ghost" onClick={reset}>
              {copy.actions.reset}
            </button>
          </div>

          <div className="rd-field">
            <label htmlFor={`${id}-html`}>{copy.snippet}</label>
            <textarea id={`${id}-html`} className={`${form.area} ${styles.snippet}`} value={HTML_SNIPPET} readOnly spellCheck={false} />
          </div>
          <div className={videoStyles.actionsRow}>
            <button type="button" className="rd-btn rd-btn-ghost" onClick={copySnippet}>
              {copy.actions.copy}
            </button>
            <span className={form.ok} role="status" aria-live="polite">
              {status}
            </span>
          </div>
        </>
      )}
    </div>
  );
}
