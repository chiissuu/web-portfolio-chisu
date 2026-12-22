// The text that goes inside each kind of QR code. Pure functions.

export type WifiSecurity = "WPA" | "WEP" | "nopass";

export interface Wifi {
  ssid: string;
  password: string;
  security: WifiSecurity;
  hidden: boolean;
}

export interface Contact {
  name: string;
  phone: string;
  email: string;
  company: string;
  url: string;
}

const wifiEscape = (value: string) => value.replace(/[\\;,:"]/g, "\\$&");

/** The format phone cameras read to join a network. */
export function wifiPayload({ ssid, password, security, hidden }: Wifi): string {
  if (!ssid) return "";
  const secret = security === "nopass" ? "" : `P:${wifiEscape(password)};`;
  return `WIFI:T:${security};S:${wifiEscape(ssid)};${secret}${hidden ? "H:true;" : ""};`;
}

const cardEscape = (value: string) => value.trim().replace(/[\\;,]/g, "\\$&").replace(/\r?\n/g, "\\n");

/** A vCard 3.0, which phones offer to save as a contact. */
export function contactPayload(contact: Contact): string {
  if (!Object.values(contact).some((value) => value.trim())) return "";
  const name = cardEscape(contact.name);
  return [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${name};;;;`,
    `FN:${name}`,
    contact.company.trim() && `ORG:${cardEscape(contact.company)}`,
    contact.phone.trim() && `TEL:${cardEscape(contact.phone)}`,
    contact.email.trim() && `EMAIL:${cardEscape(contact.email)}`,
    contact.url.trim() && `URL:${contact.url.trim()}`,
    "END:VCARD",
  ]
    .filter(Boolean)
    .join("\r\n");
}
