// Removes metadata from JPEG, PNG and WebP without re-encoding the image: only
// whole blocks of the file are dropped, so every pixel stays exactly the same.
// The one thing kept from EXIF is the orientation, or phone photos would turn
// sideways. Pure byte work with no dependencies.

export type ImageKind = "jpeg" | "png" | "webp";

export type FindingKey =
  | "location"
  | "camera"
  | "lens"
  | "serial"
  | "date"
  | "software"
  | "author"
  | "copyright"
  | "thumbnail"
  | "exif"
  | "xmp"
  | "iptc"
  | "comment"
  | "text"
  | "extraData"
  | "other";

export interface Finding {
  key: FindingKey;
  value?: string;
  /** Size of the block, for data appended after the image. */
  bytes?: number;
}

export interface CleanResult {
  kind: ImageKind;
  data: Uint8Array<ArrayBuffer>;
  findings: Finding[];
  keptOrientation: boolean;
}

type Add = (finding: Finding) => void;

const ascii = (bytes: Uint8Array, start: number, length: number) =>
  String.fromCharCode(...bytes.subarray(start, start + length));
const startsWith = (bytes: Uint8Array, text: string) => ascii(bytes, 0, text.length) === text;

function concat(parts: Uint8Array[]): Uint8Array<ArrayBuffer> {
  const out = new Uint8Array(parts.reduce((total, part) => total + part.length, 0));
  let offset = 0;
  for (const part of parts) {
    out.set(part, offset);
    offset += part.length;
  }
  return out;
}

/** A TIFF block holding only the orientation tag. */
function orientationTiff(orientation: number): Uint8Array {
  // prettier-ignore
  return new Uint8Array([
    0x4d, 0x4d, 0, 42, 0, 0, 0, 8,
    0, 1,
    0x01, 0x12, 0, 3, 0, 0, 0, 1, 0, orientation, 0, 0,
    0, 0, 0, 0,
  ]);
}

/** Reads an EXIF (TIFF) block: reports what it holds, returns the orientation. */
function readTiff(tiff: Uint8Array, add: Add): number {
  const le = tiff[0] === 0x49 && tiff[1] === 0x49;
  if (tiff.length < 8 || (!le && !(tiff[0] === 0x4d && tiff[1] === 0x4d))) {
    add({ key: "exif" });
    return 1;
  }
  const view = new DataView(tiff.buffer, tiff.byteOffset, tiff.byteLength);
  const u16 = (offset: number) => view.getUint16(offset, le);
  const u32 = (offset: number) => view.getUint32(offset, le);
  const typeSizes = [0, 1, 1, 2, 4, 8, 1, 1, 2, 4, 8, 4, 8];

  type Entry = { type: number; count: number; at: number };
  const readDirectory = (offset: number) => {
    const entries = new Map<number, Entry>();
    let next = 0;
    if (offset >= 8 && offset + 2 <= tiff.length) {
      const total = u16(offset);
      for (let i = 0; i < total; i++) {
        const entry = offset + 2 + i * 12;
        if (entry + 12 > tiff.length) break;
        const type = u16(entry + 2);
        const count = u32(entry + 4);
        const size = (typeSizes[type] ?? 0) * count;
        const at = size <= 4 ? entry + 8 : u32(entry + 8);
        if (at + size <= tiff.length) entries.set(u16(entry), { type, count, at });
      }
      const end = offset + 2 + total * 12;
      if (end + 4 <= tiff.length) next = u32(end);
    }
    return { entries, next };
  };

  const text = (entry?: Entry) =>
    entry?.type === 2
      ? new TextDecoder().decode(tiff.subarray(entry.at, entry.at + entry.count)).replace(/\0[\s\S]*$/, "").trim()
      : "";
  const pointer = (entry?: Entry) => (entry && entry.type === 4 ? u32(entry.at) : 0);

  const main = readDirectory(u32(4));
  const exif = readDirectory(pointer(main.entries.get(0x8769))).entries;
  const gps = readDirectory(pointer(main.entries.get(0x8825))).entries;
  let listed = 0;
  const report = (key: FindingKey, value: string) => {
    if (!value) return;
    listed += 1;
    add({ key, value });
  };

  // Degrees, minutes and seconds as three fractions, plus the hemisphere.
  const coordinate = (value?: Entry, reference?: Entry) => {
    if (!value || value.type !== 5 || value.count < 3) return null;
    const part = (i: number) => u32(value.at + i * 8) / (u32(value.at + i * 8 + 4) || 1);
    const degrees = part(0) + part(1) / 60 + part(2) / 3600;
    return /^[SW]/i.test(text(reference)) ? -degrees : degrees;
  };
  const latitude = coordinate(gps.get(2), gps.get(1));
  const longitude = coordinate(gps.get(4), gps.get(3));
  if (latitude !== null && longitude !== null) {
    report("location", `${latitude.toFixed(5)}, ${longitude.toFixed(5)}`);
  } else if ([...gps.keys()].some((tag) => tag !== 0)) {
    listed += 1;
    add({ key: "location" });
  }

  const make = text(main.entries.get(0x010f));
  const model = text(main.entries.get(0x0110));
  report("camera", model.startsWith(make) ? model : `${make} ${model}`.trim());
  report("lens", text(exif.get(0xa434)));
  report("serial", text(exif.get(0xa431)));
  // EXIF writes dates as 2026:12:01.
  const date = text(exif.get(0x9003)) || text(main.entries.get(0x0132));
  report("date", date.replace(/^(\d{4}):(\d\d):(\d\d)/, "$1-$2-$3"));
  report("software", text(main.entries.get(0x0131)));
  report("author", text(main.entries.get(0x013b)));
  report("copyright", text(main.entries.get(0x8298)));
  if (main.next && readDirectory(main.next).entries.has(0x0201)) {
    listed += 1;
    add({ key: "thumbnail" });
  }

  const orientationEntry = main.entries.get(0x0112);
  const orientation = orientationEntry?.type === 3 ? u16(orientationEntry.at) : 1;
  // Something else is in there, even if it is none of the fields listed above.
  if (!listed && (main.next || [...main.entries.keys()].some((tag) => tag !== 0x0112))) {
    add({ key: "exif" });
  }
  return orientation >= 1 && orientation <= 8 ? orientation : 1;
}

function cleanJpeg(input: Uint8Array, add: Add) {
  const parts: Uint8Array[] = [input.subarray(0, 2)];
  let orientation = 1;
  let i = 2;

  while (i < input.length) {
    if (input[i] !== 0xff) throw new Error("damaged");
    const marker = input[i + 1];
    if (marker === 0xff) {
      i += 1; // fill byte
      continue;
    }
    if (marker === 0xd9) {
      parts.push(input.subarray(i, i + 2));
      i += 2;
      // Anything after the end of the photo: video of a "live" photo, extra
      // previews, HDR gain map…
      if (i < input.length) add({ key: "extraData", bytes: input.length - i });
      break;
    }
    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
      parts.push(input.subarray(i, i + 2));
      i += 2;
      continue;
    }

    const length = (input[i + 2] << 8) | input[i + 3];
    const end = i + 2 + length;
    if (!(length >= 2) || end > input.length) throw new Error("damaged");
    const body = input.subarray(i + 4, end);

    let keep = true;
    if (marker === 0xe0) {
      keep = startsWith(body, "JFIF\0");
      if (!keep) add({ key: startsWith(body, "JFXX") ? "thumbnail" : "other" });
    } else if (marker === 0xe1) {
      keep = false;
      if (startsWith(body, "Exif\0\0")) orientation = readTiff(body.subarray(6), add);
      else add({ key: startsWith(body, "http://ns.adobe.com/") ? "xmp" : "other" });
    } else if (marker === 0xe2) {
      // The colour profile is needed to show the photo as it is.
      keep = startsWith(body, "ICC_PROFILE\0");
      if (!keep) add({ key: "other" });
    } else if (marker === 0xee) {
      keep = startsWith(body, "Adobe"); // colour transform, also needed
      if (!keep) add({ key: "other" });
    } else if (marker >= 0xe3 && marker <= 0xef) {
      keep = false;
      add({ key: marker === 0xed ? "iptc" : "other" });
    } else if (marker === 0xfe) {
      keep = false;
      add({ key: "comment" });
    }
    if (keep) parts.push(input.subarray(i, end));
    i = end;

    // After a "start of scan" comes compressed data until the next real marker.
    if (marker === 0xda) {
      let next = i;
      while (next < input.length) {
        const after = input[next + 1];
        if (input[next] === 0xff && after !== 0x00 && after !== 0xff && !(after >= 0xd0 && after <= 0xd7)) break;
        next += 1;
      }
      parts.push(input.subarray(i, next));
      i = next;
    }
  }

  const keptOrientation = orientation !== 1;
  if (keptOrientation) {
    const tiff = orientationTiff(orientation);
    const segment = concat([
      new Uint8Array([0xff, 0xe1, 0, tiff.length + 8, 0x45, 0x78, 0x69, 0x66, 0, 0]),
      tiff,
    ]);
    // Right after the JFIF header when there is one.
    parts.splice(parts[1]?.[1] === 0xe0 ? 2 : 1, 0, segment);
  }
  return { data: concat(parts), keptOrientation };
}

function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;
  for (const byte of bytes) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
  }
  return (crc ^ 0xffffffff) >>> 0;
}

// Chunks that change how a PNG looks or animates. Everything else is dropped.
const PNG_KEEP = new Set(
  "IHDR PLTE IDAT IEND tRNS cHRM gAMA iCCP sBIT sRGB cICP mDCv cLLi bKGD pHYs sPLT hIST acTL fcTL fdAT".split(" "),
);

function cleanPng(input: Uint8Array, add: Add) {
  const view = new DataView(input.buffer, input.byteOffset, input.byteLength);
  const parts: Uint8Array[] = [input.subarray(0, 8)];
  let orientation = 1;
  let ended = false;
  let i = 8;

  while (i + 12 <= input.length && !ended) {
    const length = view.getUint32(i);
    const type = ascii(input, i + 4, 4);
    const end = i + 12 + length;
    if (end > input.length) throw new Error("damaged");
    const body = input.subarray(i + 8, i + 8 + length);

    if (PNG_KEEP.has(type)) parts.push(input.subarray(i, end));
    else if (type === "eXIf") orientation = readTiff(body, add);
    else if (type === "tEXt" || type === "zTXt") add({ key: "text" });
    else if (type === "iTXt") add({ key: startsWith(body, "XML:com.adobe.xmp") ? "xmp" : "text" });
    else if (type === "tIME") add({ key: "date" });
    else add({ key: "other" });

    ended = type === "IEND";
    i = end;
  }
  if (!ended) throw new Error("damaged");
  if (i < input.length) add({ key: "extraData", bytes: input.length - i });

  const keptOrientation = orientation !== 1;
  if (keptOrientation) {
    const tiff = orientationTiff(orientation);
    const chunk = new Uint8Array(12 + tiff.length);
    const chunkView = new DataView(chunk.buffer);
    chunkView.setUint32(0, tiff.length);
    chunk.set([0x65, 0x58, 0x49, 0x66], 4); // "eXIf"
    chunk.set(tiff, 8);
    chunkView.setUint32(8 + tiff.length, crc32(chunk.subarray(4, 8 + tiff.length)));
    const firstData = parts.findIndex((part, index) => index > 0 && ascii(part, 4, 4) === "IDAT");
    parts.splice(firstData, 0, chunk);
  }
  return { data: concat(parts), keptOrientation };
}

const WEBP_KEEP = new Set(["VP8 ", "VP8L", "VP8X", "ALPH", "ANIM", "ANMF", "ICCP"]);

function webpChunk(type: string, body: Uint8Array): Uint8Array {
  const chunk = new Uint8Array(8 + body.length + (body.length % 2));
  for (let i = 0; i < 4; i++) chunk[i] = type.charCodeAt(i);
  new DataView(chunk.buffer).setUint32(4, body.length, true);
  chunk.set(body, 8);
  return chunk;
}

function cleanWebp(input: Uint8Array, add: Add) {
  const view = new DataView(input.buffer, input.byteOffset, input.byteLength);
  const total = view.getUint32(4, true) + 8;
  if (total > input.length) throw new Error("damaged");
  if (total < input.length) add({ key: "extraData", bytes: input.length - total });

  const chunks: { type: string; body: Uint8Array }[] = [];
  let orientation = 1;
  let i = 12;
  while (i + 8 <= total) {
    const type = ascii(input, i, 4);
    const length = view.getUint32(i + 4, true);
    if (i + 8 + length > total) throw new Error("damaged");
    const body = input.subarray(i + 8, i + 8 + length);
    if (WEBP_KEEP.has(type)) chunks.push({ type, body });
    else if (type === "EXIF") orientation = readTiff(startsWith(body, "Exif\0\0") ? body.subarray(6) : body, add);
    else add({ key: type === "XMP " ? "xmp" : "other" });
    i += 8 + length + (length % 2);
  }

  const extended = chunks.find((chunk) => chunk.type === "VP8X");
  const keptOrientation = orientation !== 1 && !!extended;
  if (extended) {
    // Flags: 0x08 = has EXIF, 0x04 = has XMP.
    const body = extended.body.slice();
    body[0] = (body[0] & ~0x0c) | (keptOrientation ? 0x08 : 0);
    extended.body = body;
  }
  if (keptOrientation) chunks.push({ type: "EXIF", body: orientationTiff(orientation) });

  const data = concat([input.subarray(0, 12), ...chunks.map((chunk) => webpChunk(chunk.type, chunk.body))]);
  new DataView(data.buffer).setUint32(4, data.length - 8, true);
  return { data, keptOrientation };
}

export function detectKind(bytes: Uint8Array): ImageKind | null {
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "jpeg";
  if (ascii(bytes, 1, 3) === "PNG" && bytes[0] === 0x89) return "png";
  if (ascii(bytes, 0, 4) === "RIFF" && ascii(bytes, 8, 4) === "WEBP") return "webp";
  return null;
}

export function cleanImage(input: Uint8Array): CleanResult {
  const kind = detectKind(input);
  if (!kind) throw new Error("unsupported");

  // One line per kind of data, however many blocks carry it.
  const found = new Map<FindingKey, Finding>();
  const add: Add = (finding) => {
    const previous = found.get(finding.key);
    if (!previous || (!previous.value && finding.value)) found.set(finding.key, finding);
  };

  const clean = kind === "jpeg" ? cleanJpeg : kind === "png" ? cleanPng : cleanWebp;
  const { data, keptOrientation } = clean(input, add);
  return { kind, data, findings: [...found.values()], keptOrientation };
}
