// Draws the watermark (a text or a logo) on an image. The sizes are relative to
// the image, so the small preview and the full-size file look the same.

export type Position = "bottomRight" | "bottomLeft" | "topRight" | "topLeft" | "center" | "tile";

export interface Mark {
  text: string;
  /** Replaces the text when set. */
  logo: HTMLImageElement | HTMLCanvasElement | null;
  position: Position;
  /** 0 to 1. */
  opacity: number;
  /** Height of the text as a percentage of the image's shorter side. */
  size: number;
  color: "#ffffff" | "#000000" | "#e0c58b";
}

export function drawMark(context: CanvasRenderingContext2D, width: number, height: number, mark: Mark): void {
  const short = Math.min(width, height);
  const margin = Math.round(short * 0.035);
  const base = (short * mark.size) / 100;
  let w: number;
  let h: number;
  let paint: (x: number, y: number) => void;

  context.save();
  context.globalAlpha = mark.opacity;

  if (mark.logo) {
    const logo = mark.logo;
    const scale = Math.min((base * 4) / logo.width, (width * 0.9) / logo.width, (height * 0.9) / logo.height);
    w = logo.width * scale;
    h = logo.height * scale;
    paint = (x, y) => context.drawImage(logo, x, y, w, h);
  } else {
    const text = mark.text.trim();
    if (!text) return context.restore();
    const font = (px: number) => `700 ${px}px Inter, Arial, sans-serif`;
    let px = Math.max(8, base);
    context.font = font(px);
    const wide = context.measureText(text).width;
    if (wide > width * 0.92) {
      px *= (width * 0.92) / wide;
      context.font = font(px);
    }
    w = context.measureText(text).width;
    h = px;
    context.textBaseline = "top";
    context.fillStyle = mark.color;
    // A soft shadow of the opposite tone keeps it readable on any photo.
    context.shadowColor = mark.color === "#000000" ? "rgb(255 255 255 / 60%)" : "rgb(0 0 0 / 60%)";
    context.shadowBlur = px * 0.18;
    paint = (x, y) => context.fillText(text, x, y);
  }

  if (mark.position === "tile") {
    const reach = Math.hypot(width, height) / 2;
    const stepX = w + base * 2.5;
    const stepY = h + base * 3.5;
    context.translate(width / 2, height / 2);
    context.rotate(-Math.PI / 6);
    for (let row = 0, y = -reach; y < reach; row++, y += stepY) {
      for (let x = -reach - (row % 2) * (stepX / 2); x < reach; x += stepX) paint(x, y);
    }
  } else {
    const x = mark.position.endsWith("Left") ? margin : mark.position === "center" ? (width - w) / 2 : width - w - margin;
    const y = mark.position.startsWith("top") ? margin : mark.position === "center" ? (height - h) / 2 : height - h - margin;
    paint(x, y);
  }
  context.restore();
}

/** Full-size copy of the image with the mark on it. */
export function renderMarked(image: ImageBitmap, mark: Mark, type: string): Promise<Blob> {
  const canvas = document.createElement("canvas");
  canvas.width = image.width;
  canvas.height = image.height;
  const context = canvas.getContext("2d");
  if (!context) return Promise.reject(new Error("Canvas 2D is not available."));
  context.drawImage(image, 0, 0);
  drawMark(context, canvas.width, canvas.height, mark);
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("Export failed."))), type, 0.92);
  });
}
