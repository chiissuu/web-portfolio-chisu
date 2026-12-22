/** iPhone photos (HEIC/HEIF). None of the image tools can read them, so they get
 * a message of their own instead of "damaged" or "unsupported". */
export const isHeic = (file: File): boolean =>
  /\.(heic|heif)$/i.test(file.name) || /^image\/hei[cf]/.test(file.type);
