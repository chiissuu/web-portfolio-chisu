import type { SetName } from "./generate";

export interface PasswordGeneratorCopy {
  result: string;
  length: string;
  sets: Record<SetName, string>;
  avoidAmbiguous: string;
  noSets: string;
  strengthLabel: string;
  strength: { weak: string; fair: string; strong: string; excellent: string };
  actions: { copy: string; again: string };
  copied: string;
  copyFailed: string;
}
