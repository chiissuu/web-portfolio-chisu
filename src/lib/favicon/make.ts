// Draws a picture as square icons of every size a website needs and packs them.
import { buildIco } from "./ico";

export interface IconStyle {
  /** Colour behind the picture; null leaves it transparent. */
  background: string | null;
  /** Empty margin around the picture, 0 to 0.25 of the side. */
  padding: number;
  /** Rounding of the corners, 0 (square) to 0.5 (circle). */
  radius: number;
  /** Fill the square and cut what sticks out, instead of fitting the picture in. */
  crop: boolean;
}

export interface IconFile {
  name: string;
  data: Uint8Array;
  type: string;
}

const MASTER = 1024;

function canvasOf(size: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas 2D is not available.");
  context.imageSmoothingQuality = "high";
  return [canvas, context];
}

/** The icon at full size; the smaller ones are reduced from it. */
export function drawMaster(image: HTMLImageElement, style: IconStyle): HTMLCanvasElement {
  const [canvas, context] = canvasOf(MASTER);
  context.beginPath();
  context.roundRect(0, 0, MASTER, MASTER, MASTER * style.radius);
  context.clip();
  if (style.background) {
    context.fillStyle = style.background;
    context.fillRect(0, 0, MASTER, MASTER);
  }
  // Some SVG files have no size of their own: they are treated as square.
  const width = image.naturalWidth || MASTER;
  const height = image.naturalHeight || MASTER;
  const room = MASTER * (1 - style.padding * 2);
  const scale = style.crop ? Math.max(room / width, room / height) : Math.min(room / width, room / height);
  context.drawImage(image, (MASTER - width * scale) / 2, (MASTER - height * scale) / 2, width * scale, height * scale);
  return canvas;
}

/** Halving step by step keeps small icons sharp. */
export function reduce(master: HTMLCanvasElement, size: number): HTMLCanvasElement {
  let current = master;
  while (current.width / 2 >= size) {
    const [half, context] = canvasOf(current.width / 2);
    context.drawImage(current, 0, 0, half.width, half.height);
    current = half;
  }
  const [result, context] = canvasOf(size);
  context.drawImage(current, 0, 0, size, size);
  return result;
}

const png = (canvas: HTMLCanvasElement) =>
  new Promise<Uint8Array>((resolve, reject) => {
    canvas.toBlob(async (blob) => {
      if (!blob) return reject(new Error("PNG export failed."));
      resolve(new Uint8Array(await blob.arrayBuffer()));
    }, "image/png");
  });

export const HTML_SNIPPET = `<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon-32x32.png" type="image/png" sizes="32x32">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">`;

export async function makeIconFiles(image: HTMLImageElement, style: IconStyle): Promise<IconFile[]> {
  const master = drawMaster(image, style);
  const at = (size: number) => png(reduce(master, size));
  // iOS paints transparency black, so its icon always gets a background.
  const apple = drawMaster(image, { ...style, background: style.background ?? "#ffffff", radius: 0 });
  const [small, medium, large, touch, android, big] = await Promise.all([
    at(16), at(32), at(48), png(reduce(apple, 180)), at(192), at(512),
  ]);
  const manifest = JSON.stringify(
    {
      icons: [
        { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
        { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
    },
    null,
    2
  );
  return [
    { name: "favicon.ico", type: "image/x-icon", data: buildIco([{ size: 16, data: small }, { size: 32, data: medium }, { size: 48, data: large }]) },
    { name: "favicon-16x16.png", type: "image/png", data: small },
    { name: "favicon-32x32.png", type: "image/png", data: medium },
    { name: "apple-touch-icon.png", type: "image/png", data: touch },
    { name: "icon-192.png", type: "image/png", data: android },
    { name: "icon-512.png", type: "image/png", data: big },
    { name: "site.webmanifest", type: "application/manifest+json", data: new TextEncoder().encode(manifest + "\n") },
    { name: "head.html", type: "text/html", data: new TextEncoder().encode(HTML_SNIPPET + "\n") },
  ];
}
