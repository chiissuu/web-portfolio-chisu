// An .ico file holding PNG images, which every current browser reads.

export function buildIco(images: { size: number; data: Uint8Array }[]): Uint8Array {
  const headerSize = 6 + images.length * 16;
  const total = images.reduce((sum, image) => sum + image.data.length, headerSize);
  const bytes = new Uint8Array(total);
  const view = new DataView(bytes.buffer);
  view.setUint16(2, 1, true); // type: icon
  view.setUint16(4, images.length, true);

  let offset = headerSize;
  images.forEach(({ size, data }, index) => {
    const entry = 6 + index * 16;
    view.setUint8(entry, size >= 256 ? 0 : size); // width, 0 means 256
    view.setUint8(entry + 1, size >= 256 ? 0 : size); // height
    view.setUint16(entry + 4, 1, true); // colour planes
    view.setUint16(entry + 6, 32, true); // bits per pixel
    view.setUint32(entry + 8, data.length, true);
    view.setUint32(entry + 12, offset, true);
    bytes.set(data, offset);
    offset += data.length;
  });
  return bytes;
}
