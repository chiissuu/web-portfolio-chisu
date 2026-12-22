// Checks and re-indents JSON by walking its text, instead of parsing it into
// values and writing them back: long numbers, repeated keys and the order of
// the keys stay exactly as they were. It also says where an error is, with the
// same words in every browser.

export type Reason =
  | "empty"
  | "end"
  | "key"
  | "colon"
  | "comma"
  | "value"
  | "string"
  | "number"
  | "trailingComma"
  | "singleQuote"
  | "comment"
  | "extra"
  | "tooDeep";

export type Result =
  | { ok: true; output: string }
  | { ok: false; reason: Reason; index: number; line: number; column: number };

class Problem {
  reason: Reason;
  index: number;
  constructor(reason: Reason, index: number) {
    this.reason = reason;
    this.index = index;
  }
}

const NUMBER = /-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?/y;
const MAX_DEPTH = 500;

/** `indent` is the text of one level; "" writes everything on one line. */
export function formatJson(source: string, indent: string): Result {
  const text = source.startsWith("﻿") ? source.slice(1) : source;
  const out: string[] = [];
  let i = 0;

  const space = () => {
    while (i < text.length && " \t\n\r".includes(text[i])) i++;
    if (text[i] === "/" && (text[i + 1] === "/" || text[i + 1] === "*")) throw new Problem("comment", i);
  };
  const newline = (depth: number) => {
    if (indent) out.push("\n" + indent.repeat(depth));
  };

  const string = () => {
    const start = i++;
    for (;;) {
      if (i >= text.length) throw new Problem("string", start);
      const c = text[i];
      if (c === '"') break;
      if (c < " ") throw new Problem("string", i);
      if (c !== "\\") {
        i++;
      } else if (text[i + 1] === "u" && /^[0-9a-fA-F]{4}$/.test(text.slice(i + 2, i + 6))) {
        i += 6;
      } else if (i + 1 < text.length && '"\\/bfnrt'.includes(text[i + 1])) {
        i += 2;
      } else {
        throw new Problem("string", i);
      }
    }
    out.push(text.slice(start, ++i));
  };

  const value = (depth: number): void => {
    if (depth > MAX_DEPTH) throw new Problem("tooDeep", i);
    space();
    const c = text[i];
    if (c === undefined) throw new Problem("end", i);

    if (c === "{" || c === "[") {
      const close = c === "{" ? "}" : "]";
      out.push(c);
      i++;
      space();
      if (text[i] === close) {
        out.push(close);
        i++;
        return;
      }
      for (;;) {
        newline(depth + 1);
        if (c === "{") {
          space();
          if (text[i] === "'") throw new Problem("singleQuote", i);
          if (text[i] !== '"') throw new Problem(i >= text.length ? "end" : "key", i);
          string();
          space();
          if (text[i] !== ":") throw new Problem(i >= text.length ? "end" : "colon", i);
          i++;
          out.push(indent ? ": " : ":");
        }
        value(depth + 1);
        space();
        if (text[i] === ",") {
          const comma = i++;
          space();
          if (text[i] === close) throw new Problem("trailingComma", comma);
          out.push(",");
          continue;
        }
        if (text[i] !== close) throw new Problem(i >= text.length ? "end" : "comma", i);
        newline(depth);
        out.push(close);
        i++;
        return;
      }
    }

    if (c === '"') return string();
    if (c === "'") throw new Problem("singleQuote", i);
    for (const word of ["true", "false", "null"]) {
      if (text.startsWith(word, i)) {
        out.push(word);
        i += word.length;
        return;
      }
    }
    NUMBER.lastIndex = i;
    const number = NUMBER.exec(text);
    if (!number) throw new Problem(c === "-" ? "number" : "value", i);
    out.push(number[0]);
    i += number[0].length;
  };

  try {
    if (!text.trim()) throw new Problem("empty", 0);
    value(0);
    space();
    if (i < text.length) throw new Problem("extra", i);
    return { ok: true, output: out.join("") };
  } catch (error) {
    if (!(error instanceof Problem)) throw error;
    const before = text.slice(0, error.index).split("\n");
    return {
      ok: false,
      reason: error.reason,
      index: error.index + (source.length - text.length),
      line: before.length,
      column: before[before.length - 1].length + 1,
    };
  }
}
