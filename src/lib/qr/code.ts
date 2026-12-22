// Builds the QR code (qrcode-generator, MIT) and draws it as SVG or PNG.
import qrcode from "qrcode-generator";

// By default the library keeps only one byte of each character, which breaks
// accents and emoji. Phone cameras read UTF-8.
qrcode.stringToBytes = (text: string) => Array.from(new TextEncoder().encode(text));

export type Level = "L" | "M" | "Q" | "H";

/** White margin around the code, in modules. Readers need it. */
const QUIET = 4;

/** Dark modules of the code, or null when the text does not fit in any size. */
export function qrMatrix(text: string, level: Level): boolean[][] | null {
  try {
    const code = qrcode(0, level);
    code.addData(text);
    code.make();
    const size = code.getModuleCount();
    return Array.from({ length: size }, (_, row) => Array.from({ length: size }, (_, column) => code.isDark(row, column)));
  } catch {
    return null;
  }
}

export function qrSvg(matrix: boolean[][], dark: string, light: string): string {
  const size = matrix.length + QUIET * 2;
  let path = "";
  matrix.forEach((row, y) =>
    row.forEach((on, x) => {
      if (on) path += `M${x + QUIET} ${y + QUIET}h1v1h-1z`;
    })
  );
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size * 10}" height="${size * 10}" shape-rendering="crispEdges"><rect width="${size}" height="${size}" fill="${light}"/><path d="${path}" fill="${dark}"/></svg>`;
}

/** PNG of about `target` pixels: every module gets the same whole number of them. */
export function qrPng(matrix: boolean[][], dark: string, light: string, target: number): Promise<Blob> {
  const size = matrix.length + QUIET * 2;
  const module = Math.max(1, Math.floor(target / size));
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size * module;
  const context = canvas.getContext("2d");
  if (!context) return Promise.reject(new Error("Canvas 2D is not available."));
  context.fillStyle = light;
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = dark;
  matrix.forEach((row, y) =>
    row.forEach((on, x) => {
      if (on) context.fillRect((x + QUIET) * module, (y + QUIET) * module, module, module);
    })
  );
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("PNG export failed."))), "image/png");
  });
}

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((at) => {
    const channel = parseInt(hex.slice(at, at + 2), 16) / 255;
    return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Cameras expect a dark code on a light background, clearly different. */
export function readableColors(dark: string, light: string): boolean {
  return (luminance(light) + 0.05) / (luminance(dark) + 0.05) >= 3;
}
