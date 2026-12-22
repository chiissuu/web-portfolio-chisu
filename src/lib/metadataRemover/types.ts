import type { VideoConverterDropzoneCopy } from "../content-types";
import type { FindingKey } from "./clean";

export interface MetadataRemoverCopy {
  dropzone: VideoConverterDropzoneCopy;
  labels: { error: string };
  actions: { download: string; reset: string };
  found: string;
  nothingFound: string;
  verified: string;
  orientationKept: string;
  preview: string;
  findings: Record<FindingKey, string>;
  errors: { tooLarge: string; unsupportedFormat: string; damaged: string; heic: string };
  /** Word added to the downloaded file's name: "photo-<fileSuffix>.jpg". */
  fileSuffix: string;
}
