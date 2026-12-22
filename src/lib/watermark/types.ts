import type { VideoConverterDropzoneCopy } from "../content-types";
import type { Mark, Position } from "./draw";

export interface WatermarkCopy {
  dropzone: VideoConverterDropzoneCopy;
  labels: { error: string };
  text: string;
  /** Written in the text field to start with. */
  defaultText: string;
  logo: string;
  addLogo: string;
  removeLogo: string;
  position: string;
  positions: Record<Position, string>;
  size: string;
  opacity: string;
  colour: string;
  colours: Record<Mark["color"], string>;
  images: string;
  addMore: string;
  remove: string;
  preview: string;
  actions: { download: string; downloadAll: string; reset: string };
  working: string;
  errors: { tooLarge: string; tooMany: string; unsupportedFormat: string; decodeFailed: string; failed: string; heic: string };
}
