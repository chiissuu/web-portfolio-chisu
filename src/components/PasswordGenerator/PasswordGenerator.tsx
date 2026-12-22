import { useCallback, useEffect, useId, useState } from "react";
import { entropyBits, generatePassword, pools, SETS, type SetName } from "../../lib/password/generate";
import type { PasswordGeneratorCopy } from "../../lib/password/types";
import videoStyles from "../VideoConverter/video-converter.module.css";
import form from "../toolForm.module.css";
import styles from "./password-generator.module.css";

const NAMES = Object.keys(SETS) as SetName[];

export default function PasswordGenerator({ copy }: { copy: PasswordGeneratorCopy }) {
  const [length, setLength] = useState(20);
  const [chosen, setChosen] = useState<SetName[]>(NAMES);
  const [avoid, setAvoid] = useState(false);
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState("");
  const id = useId();

  const sets = pools(chosen, avoid);
  const bits = entropyBits(length, sets.join("").length);
  const strength = bits < 50 ? "weak" : bits < 75 ? "fair" : bits < 100 ? "strong" : "excellent";

  const draw = useCallback(() => {
    setStatus("");
    setPassword(generatePassword(length, pools(chosen, avoid)));
  }, [length, chosen, avoid]);

  // A new password on arrival and whenever an option changes.
  useEffect(draw, [draw]);

  const copyPassword = async () => {
    try {
      await navigator.clipboard.writeText(password);
      setStatus(copy.copied);
    } catch {
      setStatus(copy.copyFailed);
    }
  };

  const toggle = (name: SetName) =>
    setChosen((current) => (current.includes(name) ? current.filter((other) => other !== name) : [...current, name]));

  return (
    <div className={videoStyles.root}>
      <div className={`glass-panel ${form.panel}`}>
        <output className={styles.password} translate="no" aria-label={copy.result}>
          {password
            ? [...password].map((character, index) => (
                <span
                  key={index}
                  className={/[0-9]/.test(character) ? styles.digit : /[a-z]/i.test(character) ? undefined : styles.symbol}
                >
                  {character}
                </span>
              ))
            : copy.noSets}
        </output>
        {password && (
          <div className={styles.strength}>
            <meter min={0} max={128} low={50} high={75} optimum={128} value={Math.min(bits, 128)} aria-label={copy.strengthLabel} />
            <span>
              {copy.strength[strength]} · {bits} bits
            </span>
          </div>
        )}
        <div className={videoStyles.actionsRow}>
          <button type="button" className="rd-btn rd-btn-primary" onClick={copyPassword} disabled={!password}>
            {copy.actions.copy}
          </button>
          <button type="button" className="rd-btn rd-btn-ghost" onClick={draw} disabled={!password}>
            {copy.actions.again}
          </button>
        </div>
        <p className={form.ok} role="status" aria-live="polite">
          {status}
        </p>
      </div>

      <label className={form.range} htmlFor={`${id}-length`}>
        <span>
          {copy.length}: <strong>{length}</strong>
        </span>
        <input id={`${id}-length`} type="range" min={8} max={64} value={length} onChange={(event) => setLength(Number(event.target.value))} />
      </label>

      <div className={styles.sets}>
        {NAMES.map((name) => (
          <label key={name} className={form.check}>
            <input type="checkbox" checked={chosen.includes(name)} onChange={() => toggle(name)} />
            {copy.sets[name]}
          </label>
        ))}
      </div>
      <label className={form.check}>
        <input type="checkbox" checked={avoid} onChange={(event) => setAvoid(event.target.checked)} />
        {copy.avoidAmbiguous}
      </label>
    </div>
  );
}
