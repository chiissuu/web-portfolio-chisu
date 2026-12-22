import type { VideoConverterDropzoneCopy } from "../content-types";

export interface FaviconGeneratorCopy {
  dropzone: VideoConverterDropzoneCopy;
  labels: { error: string };
  tabTitle: string;
  preview: string;
  padding: string;
  radius: string;
  background: string;
  backgroundColour: string;
  crop: string;
  snippet: string;
  actions: { zip: string; ico: string; reset: string; copy: string };
  copied: string;
  copyFailed: string;
  errors: { tooLarge: string; unsupportedFormat: string; decodeFailed: string; failed: string; heic: string };
}
