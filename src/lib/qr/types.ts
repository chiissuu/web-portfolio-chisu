import type { Level } from "./code";

export type QrKind = "text" | "wifi" | "contact";

export interface QrGeneratorCopy {
  kindLabel: string;
  kinds: Record<QrKind, string>;
  fields: {
    text: string;
    textPlaceholder: string;
    ssid: string;
    password: string;
    security: string;
    open: string;
    hidden: string;
    name: string;
    phone: string;
    email: string;
    company: string;
    url: string;
    size: string;
    level: string;
    dark: string;
    light: string;
  };
  levels: Record<Level, string>;
  actions: { png: string; svg: string; example: string; clear: string };
  preview: string;
  empty: string;
  tooLong: string;
  lowContrast: string;
  /** What "try an example" writes in the fields. */
  example: { text: string; ssid: string; password: string; name: string; phone: string; email: string; company: string; url: string };
}
