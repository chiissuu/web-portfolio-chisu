import { useEffect, useId, useRef, useState } from "react";
import type { ChangeEvent, DragEvent } from "react";
import { drawMark, renderMarked, type Mark, type Position } from "../../lib/watermark/draw";
import type { WatermarkCopy } from "../../lib/watermark/types";
import { isHeic } from "../../lib/isHeic";
import { zip } from "../../lib/zip";
import DropZone from "../VideoConverter/DropZone";
import videoStyles from "../VideoConverter/video-converter.module.css";
import form from "../toolForm.module.css";
import styles from "./watermark.module.css";

const MAX_BYTES = 50 * 1024 * 1024;
const MAX_IMAGES = 30;
const ACCEPT = ".png,.jpg,.jpeg,.webp,image/png,image/jpeg,image/webp";
const TYPES = ["image/png", "image/jpeg", "image/webp"];
const EXTENSIONS: Record<string, string> = { "image/png": "png", "image/jpeg": "jpg", "image/webp": "webp" };
const EXAMPLE = { src: "/assets/examples/street.jpg", name: "street.jpg" };
const PREVIEW_SIDE = 1400;

interface Item {
  id: number;
  file: File;
  thumbnail: string;
}

/** A small copy for the preview, so every change redraws at once. */
async function shrink(file: File, side: number): Promise<HTMLCanvasElement> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, side / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  canvas.getContext("2d")?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return canvas;
}

/** An <img> (not createImageBitmap) also reads SVG logos. */
async function loadLogo(file: File): Promise<HTMLImageElement | HTMLCanvasElement> {
  const type = file.type || (/\.svg$/i.test(file.name) ? "image/svg+xml" : "");
  const url = URL.createObjectURL(type ? new Blob([file], { type }) : file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    if (image.naturalWidth && image.naturalHeight) return image;
    // An SVG with no size of its own.
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 1024;
    canvas.getContext("2d")?.drawImage(image, 0, 0, 1024, 1024);
    return canvas;
  } finally {
    URL.revokeObjectURL(url);
  }
}

function save(blob: Blob, name: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  // The download has its own reference by the time this runs.
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

export default function Watermark({ copy }: { copy: WatermarkCopy }) {
  const [items, setItems] = useState<Item[]>([]);
  const [selected, setSelected] = useState(0);
  const [base, setBase] = useState<HTMLCanvasElement | null>(null);
  const [text, setText] = useState(copy.defaultText);
  const [logo, setLogo] = useState<Mark["logo"]>(null);
  const [position, setPosition] = useState<Position>("bottomRight");
  const [size, setSize] = useState(6);
  const [opacity, setOpacity] = useState(75);
  const [color, setColor] = useState<Mark["color"]>("#ffffff");
  const [error, setError] = useState("");
  const [working, setWorking] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nextId = useRef(1);
  const countRef = useRef(0);
  const id = useId();

  const mark: Mark = { text, logo, position, size, opacity: opacity / 100, color };
  const current = items.find((item) => item.id === selected) ?? items[0];

  useEffect(() => {
    if (!current) return setBase(null);
    let cancelled = false;
    // The text is drawn with the page's font, which must be ready.
    Promise.all([shrink(current.file, PREVIEW_SIDE), document.fonts.load("700 40px Inter").catch(() => [])])
      .then(([canvas]) => !cancelled && setBase(canvas))
      .catch(() => !cancelled && setError(copy.errors.decodeFailed));
    return () => {
      cancelled = true;
    };
  }, [current?.file, copy.errors.decodeFailed]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context || !base) return;
    canvas.width = base.width;
    canvas.height = base.height;
    context.drawImage(base, 0, 0);
    drawMark(context, canvas.width, canvas.height, mark);
  }, [base, text, logo, position, size, opacity, color]);

  const addImage = async (file: File) => {
    setError("");
    if (isHeic(file)) return setError(copy.errors.heic);
    if (file.size > MAX_BYTES) return setError(copy.errors.tooLarge);
    if (file.type && !TYPES.includes(file.type)) return setError(copy.errors.unsupportedFormat);
    if (countRef.current >= MAX_IMAGES) return setError(copy.errors.tooMany);
    countRef.current += 1;
    const itemId = nextId.current++;
    try {
      const thumbnail = (await shrink(file, 128)).toDataURL("image/jpeg", 0.8);
      setItems((list) => [...list, { id: itemId, file, thumbnail }].sort((a, b) => a.id - b.id));
    } catch {
      countRef.current -= 1;
      setError(copy.errors.decodeFailed);
    }
  };

  const removeImage = (itemId: number) => {
    countRef.current -= 1;
    setError("");
    setItems((list) => list.filter((item) => item.id !== itemId));
  };
  const reset = () => {
    countRef.current = 0;
    setItems([]);
    setError("");
  };

  const pick = (event: ChangeEvent<HTMLInputElement>) => {
    Array.from(event.target.files ?? []).forEach(addImage);
    event.target.value = "";
  };
  const drop = (event: DragEvent) => {
    if (!event.dataTransfer.files.length) return;
    event.preventDefault();
    Array.from(event.dataTransfer.files).forEach(addImage);
  };

  const pickLogo = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setError("");
    try {
      setLogo(await loadLogo(file));
    } catch {
      setError(copy.errors.decodeFailed);
    }
  };

  // The full-size files are made only when asked for, one after another.
  const marked = async (file: File) => {
    const bitmap = await createImageBitmap(file);
    try {
      const blob = await renderMarked(bitmap, mark, TYPES.includes(file.type) ? file.type : "image/png");
      const name = file.name.replace(/\.[^.]*$/, "") || "image";
      return { name: `${name}-marked.${EXTENSIONS[blob.type] ?? "png"}`, blob };
    } finally {
      bitmap.close();
    }
  };

  const download = async (all: boolean) => {
    setWorking(true);
    setError("");
    try {
      if (!all) {
        const result = await marked(current.file);
        save(result.blob, result.name);
      } else {
        const files: { name: string; data: Uint8Array }[] = [];
        const used = new Set<string>();
        for (const item of items) {
          const result = await marked(item.file);
          let name = result.name;
          for (let n = 2; used.has(name); n++) name = result.name.replace(/(\.[^.]*)$/, `-${n}$1`);
          used.add(name);
          files.push({ name, data: new Uint8Array(await result.blob.arrayBuffer()) });
        }
        save(zip(files), "watermark.zip");
      }
    } catch {
      setError(copy.errors.failed);
    } finally {
      setWorking(false);
    }
  };

  const slider = (name: string, label: string, value: number, min: number, max: number, onChange: (value: number) => void) => (
    <label className={form.range} htmlFor={`${id}-${name}`}>
      <span>
        {label}: <strong>{value}%</strong>
      </span>
      <input id={`${id}-${name}`} type="range" min={min} max={max} value={value} onChange={(event) => onChange(Number(event.target.value))} />
    </label>
  );

  return (
    <div className={videoStyles.root} onDragOver={(event) => event.preventDefault()} onDrop={items.length ? drop : undefined}>
      {error && (
        <p className={`glass-panel ${videoStyles.notice}`} role="status" aria-live="assertive">
          <span className={videoStyles.noticeMark}>{copy.labels.error}</span>
          {error}
        </p>
      )}

      {!items.length && <DropZone copy={copy.dropzone} onFileSelected={addImage} accept={ACCEPT} example={EXAMPLE} multiple />}

      {items.length > 0 && (
        <div className={styles.editor}>
          <div className={form.column}>
            <canvas ref={canvasRef} className={styles.preview} role="img" aria-label={copy.preview} />

            <div className={styles.strip} role="group" aria-label={copy.images}>
              {items.map((item) => (
                <span key={item.id} className={styles.thumb}>
                  <button type="button" aria-pressed={item.id === current.id} aria-label={item.file.name} onClick={() => setSelected(item.id)}>
                    <img src={item.thumbnail} alt="" />
                  </button>
                  <button type="button" className={styles.remove} aria-label={`${copy.remove} ${item.file.name}`} onClick={() => removeImage(item.id)}>
                    ×
                  </button>
                </span>
              ))}
              <label className={styles.add}>
                + {copy.addMore}
                <input className={form.fileInput} type="file" accept={ACCEPT} multiple onChange={pick} />
              </label>
            </div>
          </div>

          <div className={form.column}>
            {!logo && (
              <div className="rd-field">
                <label htmlFor={`${id}-text`}>{copy.text}</label>
                <input id={`${id}-text`} name="mark" type="text" value={text} autoComplete="off" onChange={(event) => setText(event.target.value)} />
              </div>
            )}
            <div className={videoStyles.actionsRow}>
              {logo ? (
                <button type="button" className="rd-btn rd-btn-ghost" onClick={() => setLogo(null)}>
                  {copy.removeLogo}
                </button>
              ) : (
                <label className="rd-btn rd-btn-ghost">
                  {copy.addLogo}
                  <input className={form.fileInput} type="file" accept={ACCEPT + ",.svg,image/svg+xml"} aria-label={copy.logo} onChange={pickLogo} />
                </label>
              )}
            </div>
            <div className={form.fields}>
              <div className="rd-field rd-field-full">
                <label htmlFor={`${id}-position`}>{copy.position}</label>
                <select id={`${id}-position`} value={position} onChange={(event) => setPosition(event.target.value as Position)}>
                  {(Object.keys(copy.positions) as Position[]).map((option) => (
                    <option key={option} value={option}>
                      {copy.positions[option]}
                    </option>
                  ))}
                </select>
              </div>
              {!logo && (
                <div className="rd-field rd-field-full">
                  <label htmlFor={`${id}-colour`}>{copy.colour}</label>
                  <select id={`${id}-colour`} value={color} onChange={(event) => setColor(event.target.value as Mark["color"])}>
                    {(Object.keys(copy.colours) as Mark["color"][]).map((option) => (
                      <option key={option} value={option}>
                        {copy.colours[option]}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
            {slider("size", copy.size, size, 2, 20, setSize)}
            {slider("opacity", copy.opacity, opacity, 10, 100, setOpacity)}

            <div className={videoStyles.actionsRow}>
              <button type="button" className="rd-btn rd-btn-primary" disabled={working} onClick={() => download(items.length > 1)}>
                {working ? copy.working : items.length > 1 ? copy.actions.downloadAll.replace("{n}", String(items.length)) : copy.actions.download}
              </button>
              {items.length > 1 && (
                <button type="button" className="rd-btn rd-btn-ghost" disabled={working} onClick={() => download(false)}>
                  {copy.actions.download}
                </button>
              )}
              <button type="button" className="rd-btn rd-btn-ghost" disabled={working} onClick={reset}>
                {copy.actions.reset}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
