// Password generator: card and page texts. See ./index.js.
export default {
  slug: "password-generator",
  order: 6,
  icon: '<rect x="20" y="52" width="80" height="54" rx="10"/><path d="M38 52V36a22 22 0 0 1 44 0v16"/><circle cx="40" cy="79" r="5" fill="currentColor"/><circle cx="60" cy="79" r="5" fill="currentColor"/><circle cx="80" cy="79" r="5" fill="currentColor" fill-opacity="0.45"/>',
  card: {
    es: {
      title: "Generador de contraseñas",
      label: "Contraseñas",
      short: "Largas, aleatorias y solo tuyas",
      group: "files",
      category: "Privacidad",
    },
    en: {
      title: "Password generator",
      label: "Passwords",
      short: "Long, random and only yours",
      group: "files",
      category: "Privacy",
    },
  },
  page: {
    es: {
      seo: {
        title: "Generador de contraseñas seguras",
        description:
          "Genera contraseñas seguras y aleatorias de 8 a 64 caracteres. Se crean en tu navegador: no se envían ni se guardan.",
      },
      title: "Generador de contraseñas",
      intro: "Crea una contraseña larga y aleatoria para cada cuenta.",
      notes: [
        "De 8 a 64 caracteres, con mayúsculas, minúsculas, números y símbolos a elegir.",
        "Usa el generador aleatorio criptográfico de tu navegador.",
        "Puedes quitar los caracteres que se confunden (I, l, 1, O, 0).",
        "Usa una distinta en cada sitio y guárdala en un gestor de contraseñas.",
        "Privado: se genera en tu equipo; no se envía ni se guarda en ningún sitio.",
      ],
      io: "OPCIONES → CONTRASEÑA",
      result: "Contraseña generada",
      length: "Longitud",
      sets: { upper: "Mayúsculas (A-Z)", lower: "Minúsculas (a-z)", digits: "Números (0-9)", symbols: "Símbolos (!@#…)" },
      avoidAmbiguous: "Sin caracteres que se confunden",
      noSets: "Elige al menos un tipo de carácter.",
      strengthLabel: "Fortaleza",
      strength: { weak: "Débil", fair: "Aceptable", strong: "Fuerte", excellent: "Muy fuerte" },
      actions: { copy: "Copiar contraseña", again: "Generar otra" },
      copied: "Copiada.",
      copyFailed: "No se ha podido copiar: selecciónala y cópiala.",
    },
    en: {
      seo: {
        title: "Secure password generator",
        description:
          "Generate secure random passwords from 8 to 64 characters. They are made in your browser: never sent or stored.",
      },
      title: "Password generator",
      intro: "Make a long, random password for every account.",
      notes: [
        "From 8 to 64 characters, with the capitals, lowercase, numbers and symbols you choose.",
        "Uses your browser's cryptographic random generator.",
        "You can leave out look-alike characters (I, l, 1, O, 0).",
        "Use a different one on every site and keep it in a password manager.",
        "Private: it is made on your device; it is never sent or stored anywhere.",
      ],
      io: "OPTIONS → PASSWORD",
      result: "Generated password",
      length: "Length",
      sets: { upper: "Capitals (A-Z)", lower: "Lowercase (a-z)", digits: "Numbers (0-9)", symbols: "Symbols (!@#…)" },
      avoidAmbiguous: "No look-alike characters",
      noSets: "Choose at least one kind of character.",
      strengthLabel: "Strength",
      strength: { weak: "Weak", fair: "Fair", strong: "Strong", excellent: "Very strong" },
      actions: { copy: "Copy password", again: "Make another" },
      copied: "Copied.",
      copyFailed: "It could not be copied: select it and copy it.",
    },
  },
};
