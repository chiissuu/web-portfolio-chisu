import { useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";
import styles from "./image-compressor.module.css";

interface CompareViewProps {
  beforeUrl: string;
  afterUrl: string;
  beforeLabel: string;
  afterLabel: string;
  alt: string;
  sliderLabel: string;
  zoomLabel: string;
}

const ZOOMS = [1, 2, 4, 8];
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/**
 * Before and after on top of each other, split by a draggable line: the
 * original on the left, the new file on the right. Zooming shows the loss of
 * detail; both layers share the same zoom and position.
 */
export default function CompareView(props: CompareViewProps) {
  const [split, setSplit] = useState(50);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [drag, setDrag] = useState<null | "split" | "pan">(null);

  const moveSplit = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    setSplit(clamp(((event.clientX - box.left) / box.width) * 100, 0, 100));
  };

  const handleDown = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const onLine = Math.abs(event.clientX - box.left - (split / 100) * box.width) < 28;
    // Zoomed in, dragging away from the line moves the picture.
    const mode = zoom === 1 || onLine ? "split" : "pan";
    event.currentTarget.setPointerCapture(event.pointerId);
    setDrag(mode);
    if (mode === "split") moveSplit(event);
  };

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    if (drag === "split") moveSplit(event);
    if (drag !== "pan") return;
    const box = event.currentTarget.getBoundingClientRect();
    const limit = { x: ((zoom - 1) * box.width) / 2, y: ((zoom - 1) * box.height) / 2 };
    const { movementX, movementY } = event;
    setPan((current) => ({
      x: clamp(current.x + movementX, -limit.x, limit.x),
      y: clamp(current.y + movementY, -limit.y, limit.y),
    }));
  };

  const handleKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.key === "ArrowLeft" ? -5 : event.key === "ArrowRight" ? 5 : 0;
    if (!step) return;
    event.preventDefault();
    setSplit((current) => clamp(current + step, 0, 100));
  };

  const changeZoom = (value: number) => {
    setZoom(value);
    setPan({ x: 0, y: 0 });
  };

  const transform = `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`;

  return (
    <div className={styles.compare}>
      <div
        className={`${styles.stage} ${zoom > 1 ? styles.zoomed : ""}`}
        onPointerDown={handleDown}
        onPointerMove={handleMove}
        onPointerUp={() => setDrag(null)}
        onPointerCancel={() => setDrag(null)}
      >
        <div className={styles.layer} style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}>
          <img src={props.beforeUrl} alt="" draggable={false} style={{ transform }} />
        </div>
        <div className={styles.layer} style={{ clipPath: `inset(0 0 0 ${split}%)` }}>
          <img src={props.afterUrl} alt={props.alt} draggable={false} style={{ transform }} />
        </div>
        <span className={`${styles.tag} ${styles.tagBefore}`}>{props.beforeLabel}</span>
        <span className={`${styles.tag} ${styles.tagAfter}`}>{props.afterLabel}</span>
        <div
          className={styles.divider}
          style={{ left: `${split}%` }}
          role="slider"
          tabIndex={0}
          aria-label={props.sliderLabel}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(split)}
          onKeyDown={handleKey}
        >
          <span aria-hidden="true">‹ ›</span>
        </div>
      </div>

      <div className={styles.zooms} role="group" aria-label={props.zoomLabel}>
        <span aria-hidden="true">{props.zoomLabel}</span>
        {ZOOMS.map((value) => (
          <button key={value} type="button" aria-pressed={zoom === value} onClick={() => changeZoom(value)}>
            {value}×
          </button>
        ))}
      </div>
    </div>
  );
}
