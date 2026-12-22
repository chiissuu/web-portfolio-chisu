import type { VideoConverterDropzoneCopy } from "../content-types";

export interface ImageCompressorCopy {
  dropzone: VideoConverterDropzoneCopy;
  labels: { error: string };
  actions: { download: string; reset: string };
  settings: { format: string; quality: string; size: string; originalSize: string; longestSide: string };
  hints: { jpeg: string; png: string };
  result: { before: string; after: string; smaller: string; bigger: string; same: string };
  working: string;
  preview: string;
  compare: { slider: string; zoom: string };
  errors: { tooLarge: string; unsupportedFormat: string; decodeFailed: string; failed: string; unsupportedOutput: string; heic: string };
}
