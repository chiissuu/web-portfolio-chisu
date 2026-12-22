import { useEffect, useId, useRef, useState } from "react";
import type { ChangeEvent, DragEvent } from "react";
import { formatJson, type Result } from "../../lib/json/format";
import type { JsonFormatterCopy } from "../../lib/json/types";
import videoStyles from "../VideoConverter/video-converter.module.css";
import form from "../toolForm.module.css";
import styles from "./json-formatter.module.css";

const MAX_BYTES = 5 * 1024 * 1024;
const INDENTS = { two: "  ", four: "    ", tab: "\t" };
type Indent = keyof typeof INDENTS;
type Failure = Extract<Result, { ok: false }>;

export default function JsonFormatter({ copy }: { copy: JsonFormatterCopy }) {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [indent, setIndent] = useState<Indent>("two");
  const [failure, setFailure] = useState<Failure | null>(null);
  const [fileError, setFileError] = useState("");
  const [status, setStatus] = useState("");
  const [url, setUrl] = useState<string | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const id = useId();

  useEffect(() => {
    if (!output) return setUrl(null);
    const next = URL.createObjectURL(new Blob([output + "\n"], { type: "application/json" }));
    setUrl(next);
    return () => URL.revokeObjectURL(next);
  }, [output]);

  const change = (text: string) => {
    setInput(text);
    setOutput("");
    setFailure(null);
    setStatus("");
    setFileError("");
  };

  const run = (spaces: string, text = input) => {
    setStatus("");
    const result = formatJson(text, spaces);
    setOutput(result.ok ? result.output : "");
    setFailure(result.ok ? null : result);
    if (result.ok) setStatus(copy.valid);
  };

  const load = async (file: File) => {
    if (file.size > MAX_BYTES) return setFileError(copy.errors.tooLarge);
    const text = await file.text();
    change(text);
    run(INDENTS[indent], text);
  };
  const pick = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (file) void load(file);
  };
  const drop = (event: DragEvent) => {
    const file = event.dataTransfer.files?.[0];
    if (!file) return;
    event.preventDefault();
    void load(file);
  };

  const example = () => {
    change(copy.example);
    run(INDENTS[indent], copy.example);
  };

  const goToError = () => {
    const area = inputRef.current;
    if (!area || !failure) return;
    area.focus();
    area.setSelectionRange(failure.index, Math.min(failure.index + 1, area.value.length));
    // Bring the line into view: the text is not wrapped, so lines are even.
    area.scrollTop = Math.max(0, (failure.line - 3) * parseFloat(getComputedStyle(area).lineHeight));
  };

  const copyOutput = async () => {
    try {
      await navigator.clipboard.writeText(output);
      setStatus(copy.copied);
    } catch {
      setStatus(copy.copyFailed);
    }
  };

  return (
    <div className={videoStyles.root} onDragOver={(event) => event.preventDefault()} onDrop={drop}>
      {(failure || fileError) && (
        <div className={`glass-panel ${videoStyles.notice}`} role="status" aria-live="assertive">
          <span className={videoStyles.noticeMark}>{copy.labels.error}</span>
          <span>
            {failure
              ? `${copy.line.replace("{line}", String(failure.line)).replace("{column}", String(failure.column))} ${copy.reasons[failure.reason]}`
              : fileError}
          </span>
          {failure && failure.reason !== "empty" && (
            <button type="button" className={styles.jump} onClick={goToError}>
              {copy.actions.goToError}
            </button>
          )}
        </div>
      )}

      <div className={styles.areas}>
        <div className="rd-field">
          <label htmlFor={`${id}-in`}>{copy.input}</label>
          <textarea
            id={`${id}-in`}
            ref={inputRef}
            name="json"
            className={`${form.area} ${styles.area}`}
            value={input}
            placeholder={copy.placeholder}
            spellCheck={false}
            autoComplete="off"
            onChange={(event) => change(event.target.value)}
          />
        </div>
        <div className="rd-field">
          <label htmlFor={`${id}-out`}>{copy.output}</label>
          <textarea id={`${id}-out`} className={`${form.area} ${styles.area}`} value={output} readOnly spellCheck={false} />
        </div>
      </div>

      <div className={videoStyles.actionsRow}>
        <button type="button" className="rd-btn rd-btn-primary" onClick={() => run(INDENTS[indent])}>
          {copy.actions.format}
        </button>
        <button type="button" className="rd-btn rd-btn-ghost" onClick={() => run("")}>
          {copy.actions.minify}
        </button>
        <label className={form.check}>
          {copy.indent}
          <select
            className={styles.indent}
            value={indent}
            onChange={(event) => {
              const next = event.target.value as Indent;
              setIndent(next);
              if (output) run(INDENTS[next]);
            }}
          >
            <option value="two">{copy.indents.two}</option>
            <option value="four">{copy.indents.four}</option>
            <option value="tab">{copy.indents.tab}</option>
          </select>
        </label>
      </div>

      <div className={videoStyles.actionsRow}>
        {output && url ? (
          <>
            <button type="button" className="rd-btn rd-btn-primary" onClick={copyOutput}>
              {copy.actions.copy}
            </button>
            <a className="rd-btn rd-btn-ghost" href={url} download="datos.json">
              {copy.actions.download}
            </a>
            <button type="button" className="rd-btn rd-btn-ghost" onClick={() => change("")}>
              {copy.actions.clear}
            </button>
          </>
        ) : (
          <>
            <label className="rd-btn rd-btn-ghost">
              {copy.actions.open}
              <input className={form.fileInput} type="file" accept=".json,application/json,.txt,text/plain" onChange={pick} />
            </label>
            <button type="button" className="rd-btn rd-btn-ghost" onClick={example}>
              {copy.actions.example}
            </button>
          </>
        )}
        <span className={form.ok} role="status" aria-live="polite">
          {status}
        </span>
      </div>
    </div>
  );
}
