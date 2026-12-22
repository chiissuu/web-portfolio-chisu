import { useEffect, useId, useMemo, useState } from "react";
import { qrMatrix, qrPng, qrSvg, readableColors, type Level } from "../../lib/qr/code";
import { contactPayload, wifiPayload, type Contact, type Wifi, type WifiSecurity } from "../../lib/qr/payload";
import type { QrGeneratorCopy, QrKind } from "../../lib/qr/types";
import videoStyles from "../VideoConverter/video-converter.module.css";
import form from "../toolForm.module.css";
import styles from "./qr-generator.module.css";

const NO_WIFI: Wifi = { ssid: "", password: "", security: "WPA", hidden: false };
const NO_CONTACT: Contact = { name: "", phone: "", email: "", company: "", url: "" };
const SIZES = [512, 1024, 2048];
const LEVELS: Level[] = ["L", "M", "Q", "H"];

export default function QrGenerator({ copy }: { copy: QrGeneratorCopy }) {
  const [kind, setKind] = useState<QrKind>("text");
  const [text, setText] = useState("");
  const [wifi, setWifi] = useState<Wifi>(NO_WIFI);
  const [contact, setContact] = useState<Contact>(NO_CONTACT);
  const [level, setLevel] = useState<Level>("M");
  const [size, setSize] = useState(1024);
  const [dark, setDark] = useState("#000000");
  const [light, setLight] = useState("#ffffff");
  const [urls, setUrls] = useState<{ svg: string; png: string } | null>(null);
  const id = useId();

  const payload = kind === "text" ? text : kind === "wifi" ? wifiPayload(wifi) : contactPayload(contact);
  const matrix = useMemo(() => (payload ? qrMatrix(payload, level) : null), [payload, level]);

  // Both files are ready before anyone presses download.
  useEffect(() => {
    if (!matrix) return setUrls(null);
    let cancelled = false;
    const made: string[] = [];
    (async () => {
      const png = await qrPng(matrix, dark, light, size);
      if (cancelled) return;
      made.push(URL.createObjectURL(png));
      made.push(URL.createObjectURL(new Blob([qrSvg(matrix, dark, light)], { type: "image/svg+xml" })));
      setUrls({ png: made[0], svg: made[1] });
    })().catch(() => setUrls(null));
    return () => {
      cancelled = true;
      made.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [matrix, dark, light, size]);

  const fill = () => {
    if (kind === "text") setText(copy.example.text);
    if (kind === "wifi") setWifi({ ssid: copy.example.ssid, password: copy.example.password, security: "WPA", hidden: false });
    if (kind === "contact") {
      const { name, phone, email, company, url } = copy.example;
      setContact({ name, phone, email, company, url });
    }
  };
  const clear = () => {
    setText("");
    setWifi(NO_WIFI);
    setContact(NO_CONTACT);
  };

  const field = (name: string, label: string, value: string, onChange: (value: string) => void, type = "text") => (
    <div className="rd-field">
      <label htmlFor={`${id}-${name}`}>{label}</label>
      <input
        id={`${id}-${name}`}
        name={name}
        type={type}
        value={value}
        autoComplete="off"
        spellCheck={false}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );

  return (
    <div className={videoStyles.root}>
      <div className={form.tabs} role="group" aria-label={copy.kindLabel}>
        {(Object.keys(copy.kinds) as QrKind[]).map((option) => (
          <button key={option} type="button" aria-pressed={kind === option} onClick={() => setKind(option)}>
            {copy.kinds[option]}
          </button>
        ))}
      </div>

      <div className={form.split}>
        <div className={form.column}>
          {kind === "text" && (
            <div className="rd-field">
              <label htmlFor={`${id}-text`}>{copy.fields.text}</label>
              <textarea
                id={`${id}-text`}
                name="text"
                value={text}
                placeholder={copy.fields.textPlaceholder}
                spellCheck={false}
                onChange={(event) => setText(event.target.value)}
              />
            </div>
          )}

          {kind === "wifi" && (
            <>
              {field("ssid", copy.fields.ssid, wifi.ssid, (ssid) => setWifi({ ...wifi, ssid }))}
              {wifi.security !== "nopass" &&
                field("password", copy.fields.password, wifi.password, (password) => setWifi({ ...wifi, password }))}
              <div className="rd-field">
                <label htmlFor={`${id}-security`}>{copy.fields.security}</label>
                <select
                  id={`${id}-security`}
                  value={wifi.security}
                  onChange={(event) => setWifi({ ...wifi, security: event.target.value as WifiSecurity })}
                >
                  <option value="WPA">WPA / WPA2 / WPA3</option>
                  <option value="WEP">WEP</option>
                  <option value="nopass">{copy.fields.open}</option>
                </select>
              </div>
              <label className={form.check}>
                <input type="checkbox" checked={wifi.hidden} onChange={(event) => setWifi({ ...wifi, hidden: event.target.checked })} />
                {copy.fields.hidden}
              </label>
            </>
          )}

          {kind === "contact" && (
            <>
              {field("name", copy.fields.name, contact.name, (name) => setContact({ ...contact, name }))}
              {field("phone", copy.fields.phone, contact.phone, (phone) => setContact({ ...contact, phone }), "tel")}
              {field("email", copy.fields.email, contact.email, (email) => setContact({ ...contact, email }), "email")}
              {field("company", copy.fields.company, contact.company, (company) => setContact({ ...contact, company }))}
              {field("url", copy.fields.url, contact.url, (url) => setContact({ ...contact, url }), "url")}
            </>
          )}

          <div className={form.fields}>
            <div className="rd-field">
              <label htmlFor={`${id}-size`}>{copy.fields.size}</label>
              <select id={`${id}-size`} value={size} onChange={(event) => setSize(Number(event.target.value))}>
                {SIZES.map((option) => (
                  <option key={option} value={option}>
                    {option} px
                  </option>
                ))}
              </select>
            </div>
            <div className="rd-field">
              <label htmlFor={`${id}-level`}>{copy.fields.level}</label>
              <select id={`${id}-level`} value={level} onChange={(event) => setLevel(event.target.value as Level)}>
                {LEVELS.map((option) => (
                  <option key={option} value={option}>
                    {copy.levels[option]}
                  </option>
                ))}
              </select>
            </div>
            <div className="rd-field">
              <label htmlFor={`${id}-dark`}>{copy.fields.dark}</label>
              <input id={`${id}-dark`} type="color" value={dark} onChange={(event) => setDark(event.target.value)} />
            </div>
            <div className="rd-field">
              <label htmlFor={`${id}-light`}>{copy.fields.light}</label>
              <input id={`${id}-light`} type="color" value={light} onChange={(event) => setLight(event.target.value)} />
            </div>
          </div>
        </div>

        <div className={`glass-panel ${form.panel}`}>
          {urls ? (
            <img className={styles.code} src={urls.svg} alt={copy.preview} width="280" height="280" />
          ) : (
            <p className={styles.empty} role="status">
              {payload && !matrix ? copy.tooLong : copy.empty}
            </p>
          )}
          {urls && !readableColors(dark, light) && (
            <p className={form.hint} role="status">
              {copy.lowContrast}
            </p>
          )}
          <div className={styles.actions}>
            {urls ? (
              <>
                <a className="rd-btn rd-btn-primary" href={urls.png} download="qr.png">
                  {copy.actions.png}
                </a>
                <a className="rd-btn rd-btn-ghost" href={urls.svg} download="qr.svg">
                  {copy.actions.svg}
                </a>
                <button type="button" className="rd-btn rd-btn-ghost" onClick={clear}>
                  {copy.actions.clear}
                </button>
              </>
            ) : (
              <button type="button" className="rd-btn rd-btn-ghost" onClick={fill}>
                {copy.actions.example}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
