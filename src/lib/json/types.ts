import type { Reason } from "./format";

export interface JsonFormatterCopy {
  labels: { error: string };
  input: string;
  output: string;
  placeholder: string;
  indent: string;
  indents: { two: string; four: string; tab: string };
  actions: {
    format: string;
    minify: string;
    copy: string;
    download: string;
    clear: string;
    open: string;
    example: string;
    goToError: string;
  };
  valid: string;
  copied: string;
  copyFailed: string;
  /** "Line {line}, column {column}:" */
  line: string;
  reasons: Record<Reason, string>;
  errors: { tooLarge: string };
  /** What "try an example" puts in the input. */
  example: string;
}
