// Bilingual content tree. `content.es` is the live Spanish site (unchanged
// in meaning/values from before, restructured only where the redesign
// explicitly asked for it — e.g. `about`, `servicesTools`, and the new
// `contact` fields). `content.en` is a complete, faithful English
// counterpart of the same shape (see `SiteContent` in
// `src/lib/content-types.ts`) — nothing here is summarized or trimmed.
//
// No page currently renders `content.en` (no `/en` route exists yet); it's
// prepared so a future locale switcher can consume it directly, typed
// identically to `content.es`.

import { toolCards } from "./tools/index.js";

const es = {
  // Mini-game (src/components/AimTrainer.astro). Delete this block, its twin
  // in `en` and the component to remove it.
  aim: {
    launch: "Jugar al Aim Trainer",
    title: "Aim Trainer",
    close: "Cerrar el juego",
    intro: "15 segundos y 6 dianas. Toca cuantas puedas: cada fallo baja tu precisión.",
    start: "Empezar",
    again: "Otra vez",
    time: "Tiempo",
    hits: "Aciertos",
    misses: "Fallos",
    accuracy: "Precisión",
    board: "Tablero de juego",
    target: "Diana",
    empty: "Casilla vacía",
    result: "Aciertos en 15 segundos",
    record: "Nueva mejor marca",
    best: "Mejor marca",
  },
  seo: {
    title: "chiissuu | Jesús León — Software Engineer & Data Science",
    description:
      "Portfolio de Jesús León: Ingeniería del Software, Data Science y diseño visual.",
  },
  nav: {
    home: "Inicio",
    about: "Sobre mí",
    contact: "Contacto",
    projects: "Proyectos",
    services: "Servicios",
    tools: "Tools",
    faq: "FAQ",
  },
  hero: {
    // Three distinct strings, deliberately not the same property: `CHISU`
    // is the giant 5-letter display wordmark rendered only in the hero
    // (visual identity mark, not the real site name). `CHIISSUU` is the
    // actual site/brand name — the accessible name of the crossfade and
    // anywhere else the real name is needed. `CHISU®` is a third, dedicated
    // string used ONLY for the sidebar's boxed brand mark. Never derive one
    // from the others.
    displayWordmark: "CHISU",
    siteName: "CHIISSUU",
    sidebarMark: "CHISU®",
    title: ["Software Engineer", "Data Science", "GFX"],
    primaryCta: "Ver Proyectos",
    secondaryCta: "Sobre Mí",
    imageAlt: "Retrato de Jesús León",
    motion: {
      label: "Animaciones",
      on: "sí",
      off: "no",
      aria: "Activar o desactivar las animaciones de la web",
      toastOn: "Animaciones activadas",
      toastOff: "Animaciones desactivadas",
    },
    language: {
      label: "Idioma",
      toEs: "Ver la web en español",
      toEn: "Ver la web en inglés",
    },
    menu: { open: "Abrir menú", close: "Cerrar menú" },
    tagline:
      "Mentalidad competitiva forjada en esports, criterio de equipo y una obsesión constante por la cultura visual.",
    metrics: [
      { value: "3+", label: "años construyendo y aprendiendo" },
      { value: "20+", label: "proyectos académicos y personales" },
    ],
    chips: ["Creative", "Strategist", "Efficient", "Builder", "Team-first"],
    personalNote:
      "Fuera del código, me interesan la inversión, los mercados financieros y el análisis de negocio.",
    personalNoteShort:
      "Desarrollo proyectos visuales y funcionales: uno la ingeniería de software con el diseño gráfico para darles más personalidad y una experiencia cuidada.",
  },
  about: {
    aboutMe: {
      title: "SOBRE MÍ",
      titleImage: {
        src: "/assets/images/about-title-es.webp",
        width: 2446,
        height: 1400,
        crop: { x: 173, y: 454, width: 2084, height: 558 },
      },
      groupLabels: {
        intro: "/whoami",
        difference: "Qué me diferencia de la competencia",
      },
      closingPhrase: "no tener que elegir entre que algo funcione bien y que se vea bien.",
      projectsCta: { label: "Ver mis proyectos", href: "#projects" },
      accents: {
        strong: ["Jesús León Romero Atienza", "Ingeniería del Software", "Big Data", "desarrollo full-stack", "bases de datos", "arquitectura de software", "programación de sistemas", "diseño gráfico", "trabajar en equipo", "versión propia", "varias capas"],
        emojis: [
          { text: "U-TAD", symbol: "📚" },
          { text: "esports", symbol: "🎮" },
          { text: "moda", symbol: "👟" },
          { text: "música", symbol: "🎧" },
          { text: "redes sociales", symbol: "📱" },
        ],
        location: "Madrid, España",
        flags: [
          { text: "español", country: "es" },
          { text: "C1 de inglés", country: "gb" },
          { text: "A2 de alemán", country: "de" },
        ],
        links: [
          { text: "Ingeniería del Software con mención en Ingeniería de Datos (Big Data)", href: "https://u-tad.com/grados/ingenieria-software" },
          { text: "Centro Universitario de Tecnología y Arte Digital", href: "https://maps.app.goo.gl/Ppb4QnavdNihgWui9" },
        ],
      },
      paragraphs: [
        "Soy Jesús León Romero Atienza, estudiante de Ingeniería del Software con mención en Ingeniería de Datos (Big Data) en U-TAD, el Centro Universitario de Tecnología y Arte Digital, situado en mi ciudad natal, Madrid, España.",
        "Durante estos tres años de formación he construido una base en desarrollo full-stack, bases de datos, arquitectura de software y programación de sistemas.",
        "Domino totalmente el español, tengo un nivel C1 de inglés y un A2 de alemán.",
        "Lo que me diferencia de la competencia es la forma de conectar la tecnología con el diseño gráfico, el análisis de negocios y las finanzas.",
        "Mi experiencia en esports me ha enseñado a trabajar en equipo, mantener la disciplina y tomar decisiones bajo presión.",
        "La moda, la música y las redes sociales influyen en mi criterio visual y en la forma de comunicar mis proyectos.",
        "Considero que mezclar todo esto me ayuda a dar a cada proyecto una versión propia, ya que lo puedo pensar en varias capas a la vez: cómo funciona, cómo se ve y qué le transmite a la persona que lo usa. Y para mí esa es la diferencia: no tener que elegir entre que algo funcione bien y que se vea bien.",
      ],
    },
    skillsTitle: "MI STACK DE TRABAJO",
    skillGroups: [
      {
        id: "software",
        title: "Software",
        items: [
          ["Java", "java.webp"],
          ["Python", "python.webp"],
          ["C", "c.webp"],
          ["C++", "cpp.webp"],
          ["JavaScript", "javascript.webp"],
          ["PHP", "php.webp"],
          ["TypeScript", "typescript.webp"],
        ],
      },
      {
        id: "web",
        title: "Web",
        items: [
          ["Astro", "astro.webp"],
          ["React", "react.webp"],
          ["Node.js", "nodejs.webp"],
          ["GSAP", "gsap.webp"],
        ],
      },
      {
        id: "databases",
        title: "Bases de datos",
        items: [
          ["MySQL", "mysql.webp"],
          ["PostgreSQL", "postgresql.webp"],
          ["MariaDB", "mariadb.webp"],
          ["MongoDB", "mongodb.webp"],
          ["Qdrant", "qdrant.webp"],
          ["Redis", "redis.webp"],
          ["Neo4j", "neo4j.webp"],
        ],
      },
      {
        id: "data",
        title: "Data",
        items: [
          ["Pandas", "pandas.webp"],
          ["NumPy", "numpy.webp"],
          ["Matplotlib", "matplotlib.webp"],
          ["Seaborn", "seaborn.webp"],
          ["Scikit-learn", "scikit-learn.webp"],
          ["Jupyter", "jupyter.webp"],
        ],
      },
      {
        id: "tools",
        title: "Herramientas",
        items: [
          ["Git", "git.webp"],
          ["GitHub", "github.svg"],
          ["Docker", "docker.webp"],
          ["Linux", "linux.webp"],
          ["Windows", "windows.webp"],
          ["n8n", "n8n.webp"],
        ],
      },
      {
        id: "design",
        title: "Diseño",
        items: [
          ["Photoshop", "photoshop.webp"],
          ["GIMP", "gimp.webp"],
          ["Photopea", "photopea.webp"],
          ["Canva", "canva.webp"],
          ["After Effects", "after-effects.webp"],
          ["Illustrator", "illustrator.webp"],
        ],
      },
      {
        id: "collaboration",
        title: "Documentación y colaboración",
        items: [
          ["Obsidian", "obsidian.webp"],
          ["Google Drive", "google-drive.webp"],
          ["Word", "word.webp"],
          ["Excel", "excel.webp"],
          ["PowerPoint", "powerpoint.webp"],
          ["Teams", "teams.webp"],
        ],
      },
    ],
  },
  projects: {
    eyebrow: "Proyectos",
    title: "Proyectos destacados",
    titleImage: {
      src: "/assets/images/section-title-proyectos-es.webp",
      width: 2000,
      height: 1145,
      crop: { x: 103, y: 389, width: 1817, height: 436 },
    },
    note:
      "Modelos de machine learning, una plataforma en Java, una web y un script en Python. Todos con su código en GitHub.",
    noteStrong: ["machine learning", "código en GitHub"],
    moreLabel: "Ver más en GitHub",
    moreHref: "https://github.com/chiissuu",
    railNav: {
      label: "Carrusel de proyectos",
      prev: "Proyecto anterior",
      next: "Proyecto siguiente",
    },
    items: [
      {
        id: "01",
        art: "network",
        slug: "cats",
        category: "DEEP LEARNING",
        tags: ["Keras", "Transfer learning", "Python"],
        title: "Clasificador de perros y gatos",
        description:
          "Cuatro experimentos con Keras y TensorFlow, de una CNN propia a VGG16 preentrenada. El modelo elegido logra un 91 % en Kaggle.",
        status: "",
        metric: { value: "91%", label: "en Kaggle" },
        href: "https://github.com/chiissuu/cats-vs-dogs-cnn-transfer-learning",
      },
      {
        id: "02",
        art: "spam",
        slug: "spam",
        category: "NLP",
        tags: ["PyTorch", "Hugging Face", "Python"],
        title: "Detector de spam con Transformers",
        description:
          "Seis experimentos para clasificar mensajes, de una bolsa de palabras a DistilBERT y RoBERTa. DistilBERT fue el modelo elegido.",
        status: "",
        metric: { value: "0,900", label: "MCC en Kaggle" },
        href: "https://github.com/chiissuu/spam-classification-nlp-transformers",
      },
      {
        id: "03",
        art: "lyrics",
        slug: "lyrics",
        category: "NLP",
        tags: ["scikit-learn", "DistilBERT", "Python"],
        title: "Género musical por la letra",
        description:
          "Siete experimentos sobre 53.882 letras de seis géneros. Un SVM lineal con TF-IDF supera a DistilBERT y entrena mucho antes.",
        status: "",
        href: "https://github.com/chiissuu/lyrics-music-genre-classification",
      },
      {
        id: "04",
        art: "order",
        slug: "restaurant",
        category: "BACKEND / POO",
        tags: ["Java", "UML", "Patrones de diseño"],
        title: "Plataforma de pedidos de restaurante",
        description:
          "Proyecto universitario en equipo inspirado en Uber Eats y Glovo: comidas personalizables, varios métodos de entrega, precios dinámicos y notificaciones, con siete patrones de diseño.",
        status: "",
        href: "https://github.com/chiissuu/Restaurant-Ordering-Platform",
      },
      {
        id: "05",
        art: "shop",
        slug: "fortnite",
        category: "WEB / API",
        tags: ["JavaScript", "Vite", "API"],
        title: "Tienda diaria de Fortnite",
        description:
          "Aplicación web que muestra la tienda diaria de Fortnite desde una API pública: secciones, tarjetas con precio, favoritos guardados y una caché de tres horas.",
        status: "",
        href: "https://github.com/chiissuu/fortnite-daily-shop",
      },
      {
        id: "06",
        art: "graph",
        slug: "instagram",
        category: "AUTOMATIZACIÓN",
        tags: ["Python", "Playwright", "CLI"],
        title: "Instagram Checker",
        description:
          "Script en Python que compara seguidores y seguidos desde el export oficial de Instagram para ver quién no te sigue. Todo en local; la verificación online es opcional.",
        status: "",
        href: "https://github.com/chiissuu/instagram-checker",
      },
    ],
  },
  services: {
    eyebrow: "Servicios",
    title: "Servicios",
    intro: "Trabajo técnico y visual para negocios que necesitan resolver bien ambas partes.",
    items: [
      "Automatización de procesos tecnológicos para empresas",
      "Páginas web comerciales, visuales y estéticas",
      "Asesoramiento técnico y visual previo",
      "Auditoría personal obligatoria con el cliente antes del desarrollo, para entender el problema, reducir errores y ajustar expectativas",
      "Recomendaciones extra sobre estructura, diseño, comunicación y viabilidad técnica",
    ],
    cta: "Ver todos los servicios",
    page: {
      eyebrow: "Servicios profesionales",
      title: "Servicios",
      intro:
        "Desarrollo web full-stack, automatización de procesos y asesoramiento técnico/visual para empresas.",
      articles: [
        {
          title: "Automatización de procesos tecnológicos",
          text: "Automatización de tareas repetitivas, integraciones y flujos internos para reducir trabajo manual.",
          tags: ["Automatización", "Procesos", "Sistemas"],
          art: "flow",
        },
        {
          title: "Páginas web comerciales y visuales",
          text: "Webs con estructura clara, orientadas a presentar servicios o productos con una estética cuidada.",
          tags: ["Web", "UI", "Negocio"],
          art: "web",
        },
        {
          title: "Auditoría y asesoramiento técnico/visual",
          text: "Sesión previa obligatoria para entender el problema real antes de proponer una solución técnica o visual.",
          tags: ["Auditoría", "Consultoría", "Estrategia"],
          art: "audit",
        },
      ],
      form: {
        title: "Cuéntame tu proyecto",
        submitIdle: "Enviar solicitud",
        submitLoading: "Enviando…",
        submitSuccess: "Formulario preparado. El envío real se conectará próximamente.",
        submitError: "Revisa los campos marcados antes de continuar.",
        fields: {
          name: "Nombre",
          email: "Email",
          company: "Empresa / proyecto",
          serviceType: "Tipo de servicio",
          serviceOptions: [
            "Automatización de procesos",
            "Web comercial / visual",
            "Auditoría y asesoramiento",
            "Otro",
          ],
          budget: "Presupuesto estimado",
          timeline: "Plazo aproximado",
          problem: "Descripción del problema",
          message: "Mensaje adicional",
        },
      },
    },
  },
  tools: {
    eyebrow: "Tools",
    title: "Tools útiles personales",
    intro: "Pequeñas herramientas personales que voy construyendo y publicando poco a poco.",
    cta: "Ver tools",
    page: {
      eyebrow: "Utilidades personales",
      title: "Tools",
      seo: {
        title: "Tools",
        description:
          "Herramientas gratuitas de vídeo e imagen que funcionan en tu navegador. Nada se sube a ningún servidor.",
      },
      intro: "Herramientas que se ejecutan en tu navegador: tus archivos no se suben a ningún servidor. Cada una carga solo lo que necesita cuando la abres, así que esta página y la portada son ligeras.",
      backLabel: "← Todas las tools",
      items: [
        {
          title: "Conversor de vídeo a MP3 / MP4",
          status: "Disponible",
          text:
            "Extrae el audio de un vídeo como MP3 o conviértelo a un MP4 compatible. Todo se procesa en tu navegador — nada se sube a ningún servidor.",
          tags: ["Vídeo", "Audio", "Local"],
          cta: "Abrir conversor",
          state: "available",
          category: "Vídeo",
          featured: true,
          art: "video",
          href: "/tools/video-converter/",
        },
        {
          title: "Quitafondos de imágenes",
          status: "Disponible",
          text:
            "Quita el fondo de una foto y descarga un PNG transparente. Un modelo de IA (MODNet) se ejecuta en tu navegador: la imagen no sale de tu dispositivo.",
          tags: ["Imagen", "IA", "Local"],
          cta: "Abrir quitafondos",
          state: "available",
          category: "Imagen",
          featured: true,
          art: "image",
          href: "/tools/background-remover/",
        },
      ],
    },
  },
  servicesTools: {
    services: {
      title: "Servicios",
      titleImage: {
        src: "/assets/images/section-title-servicios-es.webp",
        width: 2000,
        height: 1145,
        crop: { x: 138, y: 391, width: 1743, height: 434 },
      },
      description: [
        { text: "Combino " },
        { text: "desarrollo técnico", strong: true },
        { text: " y " },
        { text: "criterio visual", strong: true },
        { text: ": automatizo tareas que hoy haces a mano y hago la web de tu negocio, del código al diseño." },
      ],
      process: {
        title: "Cómo trabajo",
        steps: [
          {
            title: "Asesoramiento previo",
            text: "Se valora qué necesitas, en lo técnico y en lo visual, antes de escribir una línea.",
          },
          {
            title: "Auditoría obligatoria",
            text: "Una sesión contigo para entender el problema, reducir errores y alinear expectativas.",
          },
          {
            title: "Desarrollo",
            text: "La automatización o la web, construida sobre lo acordado en la auditoría.",
          },
          {
            title: "Recomendaciones",
            text: "Propuestas adicionales sobre estructura, diseño, comunicación y viabilidad técnica.",
          },
        ],
      },
      ctaLabel: "Cuéntame tu proyecto",
    },
    tools: {
      title: "Tools",
      titleImage: {
        src: "/assets/images/section-title-tools-es.webp",
        width: 2000,
        height: 1145,
        crop: { x: 535, y: 407, width: 965, height: 414 },
      },
      description:
        "Pequeñas herramientas personales que nacen de necesidades concretas: sencillas, accesibles y transparentes. La colección crece poco a poco.",
      catalog: {
        filterFeatured: "Destacadas",
        filterAll: "Todas",
        categoriesLabel: "Filtrar por categoría",
        moreLabel: "Ver todas ({n})",
        lessLabel: "Ver menos",
        emptyLabel: "No hay herramientas con ese filtro.",
        count: { tools: ["herramienta", "herramientas"], available: ["disponible", "disponibles"] },
      },
      ctaLabel: "Ver todas las tools",
      href: "/tools/",
    },
  },
  contact: {
    eyebrow: "Contacto",
    title: "Hablemos de tu próxima idea",
    titleImage: {
      src: "/assets/images/section-title-contacto-es.webp",
      width: 2000,
      height: 1145,
      crop: { x: 234, y: 396, width: 1562, height: 423 },
    },
    text: "Si tienes un proyecto, una oferta o una pregunta sobre algo de lo que has visto aquí, escríbeme.",
    directTitle: "Escríbeme directamente",
    emailIntro: "La vía más rápida: respondo desde este correo.",
    emailButton: "Escribir por email",
    copyLabel: "Copiar",
    copiedLabel: "Copiado",
    channelsLabel: "También me encuentras en",
    formTitle: "O déjame un mensaje",
    links: {
      email: "jesusleonromero233@gmail.com",
      cv: "/assets/cv/CV-Jesus-Leon-Romero.pdf",
      cvButton: "Ver CV",
      cvAria: "Ver CV (PDF, se abre en otra pestaña)",
      github: "https://github.com/chiissuu",
      githubLabel: "GitHub",
      linktree: "https://linktr.ee/chiissuu",
      linktreeLabel: "Redes Sociales",
      linkedin: "https://www.linkedin.com/in/jesusleonromero/",
      linkedinLabel: "LinkedIn",
      linkedinTooltip: "Enlace todavía no disponible",
    },
    form: {
      notice: "Al enviar se abrirá tu aplicación de correo con el mensaje ya preparado; no se guarda nada en ningún servidor.",
      submitIdle: "Enviar mensaje",
      submitLoading: "Preparando…",
      submitSuccess: "Se abrirá tu correo con el mensaje preparado. Si no se abre, copia mi email con el botón de al lado.",
      submitError: "Revisa los campos marcados antes de continuar.",
      fields: {
        name: "Nombre",
        email: "Email",
        reason: "Motivo",
        reasonOptions: ["Colaboración", "Proyecto", "Pregunta", "Otro"],
        message: "Mensaje",
      },
    },
  },
  faq: {
    eyebrow: "FAQ",
    title: "Preguntas frecuentes",
    titleImage: {
      src: "/assets/images/section-title-faq-es.webp",
      width: 2000,
      height: 1145,
      crop: { x: 692, y: 423, width: 621, height: 416 },
    },
    lead: "Lo que suelen preguntarme antes de empezar.",
    items: [
      {
        q: "¿Tienes experiencia profesional?",
        a: "Todavía no en un puesto profesional — este portfolio se centra en proyectos académicos y personales mientras termino el grado.",
        link: { label: "Ver mis proyectos", href: "#projects" },
      },
      {
        q: "¿Qué tecnologías usas?",
        a: "Sobre todo Python, JavaScript y TypeScript, con Astro y React para la web, y bases de datos como MongoDB, Redis o Neo4j. El stack completo está en «Mi stack de trabajo».",
        link: { label: "Ver mi stack", href: "#stack" },
      },
      {
        q: "¿Cómo empezamos un proyecto?",
        a: "Con asesoramiento previo y una auditoría personal obligatoria contigo, para entender bien el problema, reducir errores y alinear expectativas antes de desarrollar.",
        link: { label: "Ver cómo trabajo", href: "#services" },
      },
      {
        q: "¿Estás disponible para trabajos freelance?",
        a: "Estoy abierto a hablar de proyectos: cuéntame qué necesitas y valoramos juntos si encaja con mi disponibilidad.",
        link: { label: "Escribirme", href: "#contact" },
      },
      {
        q: "¿Puedo ver tu trabajo de diseño gráfico?",
        a: "Sí — en mi archivo de diseño, en Google Drive, puedes ver algunos de mis trabajos.",
        link: { label: "Ver el archivo de diseño", href: "https://drive.google.com/drive/folders/1e5ltPjqbFB5bYeWJhEbrtPfGYHE3329-?usp=sharing" },
      },
      {
        q: "¿El conversor de vídeo sube mis archivos a algún servidor?",
        a: "No. Todo se procesa en tu navegador; ni el vídeo ni el audio salen de tu equipo.",
        link: { label: "Ver las herramientas", href: "#tools" },
      },
      {
        q: "¿Cuál es la mejor forma de contactarte?",
        a: "El email es el canal más directo: puedes escribirme desde el botón de Contacto o dejarme un mensaje en el formulario.",
        link: { label: "Ir a Contacto", href: "#contact" },
      },
    ],
    more: {
      text: "¿No está tu pregunta?",
      linkLabel: "Escríbeme",
      href: "#contact",
    },
  },
  closing: {
    text: "Gracias por llegar hasta aquí.",
    signature: "— chiissuu",
    topLabel: "Volver arriba",
  },
  videoConverter: {
    seo: {
      title: "Conversor de vídeo a MP3/MP4",
      description:
        "Extrae audio en MP3 o convierte tu vídeo a un MP4 compatible, totalmente en tu navegador. Nada se sube a ningún servidor.",
    },
    eyebrow: "Herramientas",
    title: "Conversor de vídeo",
    intro: "Saca el audio en MP3 o convierte tu vídeo a MP4.",
    notes: [
      "MP3 a 128, 192 o 256 kbps. El MP4 usa H.264 y AAC, que reproducen casi todos los dispositivos.",
      "Admite MP4, WebM, MOV, MKV, AVI, M4V y OGV, hasta 200 MB y 15 minutos.",
      "Ves el progreso y puedes cancelar. La primera vez descarga el motor (FFmpeg), unos 10 MB.",
      "Privado: el vídeo se procesa en tu navegador y no se sube a ningún servidor.",
      "Usa solo archivos propios o que tengas permiso para usar.",
    ],
    labels: {
      error: "Error",
      warning: "Aviso",
    },
    dropzone: {
      label: "Arrastra un vídeo aquí o haz clic para seleccionarlo",
      hint: "Formatos de vídeo habituales · Máximo 200 MB · Máximo 15 minutos",
      button: "Seleccionar archivo",
      example: "Probar con un ejemplo",
      exampleError: "No se ha podido cargar el ejemplo. Vuelve a intentarlo.",
      dragActive: "Suelta el archivo para cargarlo",
    },
    fileInfo: {
      name: "Nombre",
      size: "Tamaño",
      duration: "Duración",
      format: "Formato original",
      unknownDuration: "No disponible",
    },
    output: {
      label: "Formato de salida",
      mp3: "MP3 (solo audio)",
      mp4: "MP4 (vídeo compatible)",
      bitrateLabel: "Calidad del audio",
      bitrate128: "128 kbps",
      bitrate192: "192 kbps (recomendado)",
      bitrate256: "256 kbps",
    },
    actions: {
      convert: "Iniciar conversión",
      cancel: "Cancelar",
      download: "Descargar archivo",
      reset: "Convertir otro archivo",
    },
    status: {
      loadingEngine: "Descargando e iniciando el motor de conversión local (solo la primera vez)…",
      converting: "Convirtiendo…",
      done: "Conversión completada.",
      cancelled: "Conversión cancelada.",
    },
    errors: {
      tooLarge: "El archivo supera el tamaño máximo permitido (200 MB).",
      tooLong: "El vídeo supera la duración máxima permitida (15 minutos).",
      unsupportedFormat:
        "Este archivo no parece ser un vídeo compatible. Prueba con MP4, WebM, MOV, MKV o AVI.",
      emptyFile: "El archivo está vacío o no se ha podido leer.",
      metadataUnreadable:
        "Tu navegador no ha podido leer los metadatos de este vídeo. Puede que el formato no sea compatible.",
      engineLoadFailed:
        "No se pudo cargar el motor de conversión local. Comprueba tu conexión e inténtalo de nuevo.",
      conversionFailed: "Ha ocurrido un error durante la conversión. Prueba con otro archivo.",
      noAudio: "Este vídeo no tiene sonido, así que no hay audio que sacar. Puedes convertirlo a MP4.",
      alreadyConverting: "Ya hay una conversión en curso.",
    },
    memoryWarning:
      "Este archivo es grande para un dispositivo móvil o con poca memoria. La conversión puede ir lenta o fallar.",
  },
  backgroundRemover: {
    seo: {
      title: "Quitafondos de imágenes",
      description:
        "Quita el fondo de una foto y descarga un PNG transparente, todo en tu navegador. Nada se sube a ningún servidor.",
    },
    eyebrow: "Herramientas",
    title: "Quitafondos",
    intro: "Quita el fondo de una foto y descarga un PNG transparente.",
    notes: [
      "Funciona mejor con retratos y fotos de personas.",
      "Usa un modelo de IA (MODNet). La primera vez descarga unos 10 MB.",
      "Admite JPG, PNG y WebP de hasta 20 MB. El PNG sale con un máximo de 4096 px de lado.",
      "Privado: la imagen se procesa en tu navegador y no se sube a ningún servidor.",
      "Usa solo imágenes propias o que tengas permiso para usar.",
    ],
    labels: {
      error: "Error",
      warning: "Aviso",
    },
    dropzone: {
      label: "Arrastra una imagen aquí o haz clic para seleccionarla",
      hint: "JPG, PNG o WebP · Máximo 20 MB · Funciona mejor con personas",
      button: "Seleccionar imagen",
      example: "Probar con un ejemplo",
      exampleError: "No se ha podido cargar el ejemplo. Vuelve a intentarlo.",
      dragActive: "Suelta la imagen para cargarla",
    },
    actions: {
      remove: "Quitar el fondo",
      download: "Descargar PNG",
      reset: "Probar con otra imagen",
    },
    status: {
      loadingEngine: "Descargando el modelo, unos 10 MB (solo la primera vez)…",
      processing: "Quitando el fondo…",
      done: "Listo: el fondo se ha quitado.",
      nothingFound: "No se ha encontrado ninguna persona, así que el PNG ha salido casi vacío. Prueba con una foto donde se vea bien a alguien.",
    },
    preview: {
      original: "Original",
      result: "Sin fondo",
    },
    errors: {
      tooLarge: "La imagen supera el tamaño máximo permitido (20 MB).",
      unsupportedFormat: "Este archivo no parece una imagen compatible. Prueba con JPG, PNG o WebP.",
      emptyFile: "El archivo está vacío o no se ha podido leer.",
      decodeFailed: "Tu navegador no ha podido leer esta imagen. Prueba con otro archivo.",
      heic: "Las fotos HEIC del iPhone no se pueden abrir aquí. Guárdala o compártela como JPG y vuelve a probar.",
      engineLoadFailed:
        "No se pudo cargar el modelo local. Comprueba tu conexión e inténtalo de nuevo.",
      processingFailed:
        "Ha ocurrido un error al quitar el fondo. Prueba con otra imagen o con una más pequeña.",
    },
    fileSuffix: "sin-fondo",
    credits: "Modelo MODNet (licencia Apache-2.0) ejecutado con ONNX Runtime Web.",
  },
  notFound: {
    seo: {
      title: "Página no encontrada",
      description: "La página que buscas no existe o se ha movido.",
    },
    eyebrow: "Error 404",
    title: "Aquí el camino se corta",
    text: "La página que buscas no existe o se ha movido. Vuelve al inicio y sigue el hilo desde allí.",
    cta: "Volver al inicio",
  },
};

const en = {
  aim: {
    launch: "Play Aim Trainer",
    title: "Aim Trainer",
    close: "Close the game",
    intro: "15 seconds, 6 targets. Hit as many as you can: every miss lowers your accuracy.",
    start: "Start",
    again: "Play again",
    time: "Time",
    hits: "Hits",
    misses: "Misses",
    accuracy: "Accuracy",
    board: "Game board",
    target: "Target",
    empty: "Empty cell",
    result: "Hits in 15 seconds",
    record: "New personal best",
    best: "Personal best",
  },
  seo: {
    title: "chiissuu | Jesús León — Software Engineer & Data Science",
    description:
      "Portfolio of Jesús León: Software Engineering, Data Science, and visual design.",
  },
  nav: {
    home: "Home",
    about: "About Me",
    contact: "Contact",
    projects: "Projects",
    services: "Services",
    tools: "Tools",
    faq: "FAQ",
  },
  hero: {
    // See the `es` block above for why these are three separate fields.
    displayWordmark: "CHISU",
    siteName: "CHIISSUU",
    sidebarMark: "CHISU®",
    title: ["Software Engineer", "Data Science", "GFX"],
    primaryCta: "View Projects",
    secondaryCta: "About Me",
    imageAlt: "Portrait of Jesús León",
    motion: {
      label: "Animations",
      on: "on",
      off: "off",
      aria: "Turn the site animations on or off",
      toastOn: "Animations on",
      toastOff: "Animations off",
    },
    language: {
      label: "Language",
      toEs: "View the site in Spanish",
      toEn: "View the site in English",
    },
    menu: { open: "Open menu", close: "Close menu" },
    tagline:
      "Competitive mindset forged in esports, team judgment, and a constant obsession with visual culture.",
    metrics: [
      { value: "3+", label: "years building and learning" },
      { value: "20+", label: "academic and personal projects" },
    ],
    chips: ["Creative", "Strategist", "Efficient", "Builder", "Team-first"],
    personalNote:
      "Outside of code, I am interested in investing, financial markets and business analysis.",
    personalNoteShort:
      "I develop visual, functional projects: I combine software engineering with graphic design to give them more personality and a thoughtfully designed experience.",
  },
  about: {
    aboutMe: {
      title: "ABOUT ME",
      titleImage: {
        src: "/assets/images/about-title-en.webp",
        width: 2446,
        height: 1400,
        crop: { x: 139, y: 475, width: 2157, height: 537 },
      },
      groupLabels: {
        intro: "/whoami",
        difference: "What sets me apart from the competition",
      },
      closingPhrase: "not having to choose between something that works well and something that looks good.",
      projectsCta: { label: "View my projects", href: "#projects" },
      accents: {
        strong: ["Jesús León Romero Atienza", "Software Engineering", "Big Data", "full-stack development", "databases", "software architecture", "systems programming", "graphic design", "work as part of a team", "a distinct identity", "several layers"],
        emojis: [
          { text: "U-TAD", symbol: "📚" },
          { text: "esports", symbol: "🎮" },
          { text: "Fashion", symbol: "👟" },
          { text: "music", symbol: "🎧" },
          { text: "social media", symbol: "📱" },
        ],
        location: "Madrid, Spain",
        flags: [
          { text: "Spanish", country: "es" },
          { text: "C1 level of English", country: "gb" },
          { text: "A2 level of German", country: "de" },
        ],
        links: [
          { text: "Software Engineering student specializing in Data Engineering (Big Data)", href: "https://u-tad.com/grados/ingenieria-software" },
          { text: "University Center for Technology and Digital Art", href: "https://maps.app.goo.gl/Ppb4QnavdNihgWui9" },
        ],
      },
      paragraphs: [
        "I am Jesús León Romero Atienza, a Software Engineering student specializing in Data Engineering (Big Data) at U-TAD, the University Center for Technology and Digital Art, in my hometown of Madrid, Spain.",
        "During these three years of study, I have built a foundation in full-stack development, databases, software architecture, and systems programming.",
        "I am fully fluent in Spanish, with a C1 level of English and an A2 level of German.",
        "What sets me apart from the competition is how I connect technology with graphic design, business analysis, and finance.",
        "My experience in esports has taught me to work as part of a team, stay disciplined, and make decisions under pressure.",
        "Fashion, music, and social media influence my visual judgment and the way I communicate my projects.",
        "I think mixing all of this helps me give each project a distinct identity, since I can think about it in several layers at once: how it works, how it looks and what it says to the person using it. And for me that's the difference: not having to choose between something that works well and something that looks good.",
      ],
    },
    skillsTitle: "MY WORK STACK",
    skillGroups: [
      {
        id: "software",
        title: "Software",
        items: [
          ["Java", "java.webp"],
          ["Python", "python.webp"],
          ["C", "c.webp"],
          ["C++", "cpp.webp"],
          ["JavaScript", "javascript.webp"],
          ["PHP", "php.webp"],
          ["TypeScript", "typescript.webp"],
        ],
      },
      {
        id: "web",
        title: "Web",
        items: [
          ["Astro", "astro.webp"],
          ["React", "react.webp"],
          ["Node.js", "nodejs.webp"],
          ["GSAP", "gsap.webp"],
        ],
      },
      {
        id: "databases",
        title: "Databases",
        items: [
          ["MySQL", "mysql.webp"],
          ["PostgreSQL", "postgresql.webp"],
          ["MariaDB", "mariadb.webp"],
          ["MongoDB", "mongodb.webp"],
          ["Qdrant", "qdrant.webp"],
          ["Redis", "redis.webp"],
          ["Neo4j", "neo4j.webp"],
        ],
      },
      {
        id: "data",
        title: "Data",
        items: [
          ["Pandas", "pandas.webp"],
          ["NumPy", "numpy.webp"],
          ["Matplotlib", "matplotlib.webp"],
          ["Seaborn", "seaborn.webp"],
          ["Scikit-learn", "scikit-learn.webp"],
          ["Jupyter", "jupyter.webp"],
        ],
      },
      {
        id: "tools",
        title: "Tools",
        items: [
          ["Git", "git.webp"],
          ["GitHub", "github.svg"],
          ["Docker", "docker.webp"],
          ["Linux", "linux.webp"],
          ["Windows", "windows.webp"],
          ["n8n", "n8n.webp"],
        ],
      },
      {
        id: "design",
        title: "Design",
        items: [
          ["Photoshop", "photoshop.webp"],
          ["GIMP", "gimp.webp"],
          ["Photopea", "photopea.webp"],
          ["Canva", "canva.webp"],
          ["After Effects", "after-effects.webp"],
          ["Illustrator", "illustrator.webp"],
        ],
      },
      {
        id: "collaboration",
        title: "Documentation & collaboration",
        items: [
          ["Obsidian", "obsidian.webp"],
          ["Google Drive", "google-drive.webp"],
          ["Word", "word.webp"],
          ["Excel", "excel.webp"],
          ["PowerPoint", "powerpoint.webp"],
          ["Teams", "teams.webp"],
        ],
      },
    ],
  },
  projects: {
    eyebrow: "Projects",
    title: "Featured Projects",
    titleImage: {
      src: "/assets/images/section-title-projects-en.webp",
      width: 2000,
      height: 1145,
      crop: { x: 181, y: 387, width: 1621, height: 445 },
    },
    note:
      "Machine learning models, a Java platform, a web app and a Python script. All of them with their code on GitHub.",
    noteStrong: ["Machine learning", "code on GitHub"],
    moreLabel: "See more on GitHub",
    moreHref: "https://github.com/chiissuu",
    railNav: {
      label: "Projects carousel",
      prev: "Previous project",
      next: "Next project",
    },
    items: [
      {
        id: "01",
        art: "network",
        slug: "cats",
        category: "DEEP LEARNING",
        tags: ["Keras", "Transfer learning", "Python"],
        title: "Dog and cat classifier",
        description:
          "Four experiments with Keras and TensorFlow, from a custom CNN to a pretrained VGG16. The chosen model scores 91% on Kaggle.",
        status: "",
        metric: { value: "91%", label: "on Kaggle" },
        href: "https://github.com/chiissuu/cats-vs-dogs-cnn-transfer-learning",
      },
      {
        id: "02",
        art: "spam",
        slug: "spam",
        category: "NLP",
        tags: ["PyTorch", "Hugging Face", "Python"],
        title: "Spam detector with Transformers",
        description:
          "Six experiments to classify messages, from a bag of words to DistilBERT and RoBERTa. DistilBERT was the chosen model.",
        status: "",
        metric: { value: "0.900", label: "MCC on Kaggle" },
        href: "https://github.com/chiissuu/spam-classification-nlp-transformers",
      },
      {
        id: "03",
        art: "lyrics",
        slug: "lyrics",
        category: "NLP",
        tags: ["scikit-learn", "DistilBERT", "Python"],
        title: "Music genre from lyrics",
        description:
          "Seven experiments on 53,882 lyrics across six genres. A linear SVM with TF-IDF beats DistilBERT and trains much faster.",
        status: "",
        href: "https://github.com/chiissuu/lyrics-music-genre-classification",
      },
      {
        id: "04",
        art: "order",
        slug: "restaurant",
        category: "BACKEND / OOP",
        tags: ["Java", "UML", "Design patterns"],
        title: "Restaurant ordering platform",
        description:
          "A team university project inspired by Uber Eats and Glovo: custom meals, several delivery methods, dynamic pricing and notifications, built with seven design patterns.",
        status: "",
        href: "https://github.com/chiissuu/Restaurant-Ordering-Platform",
      },
      {
        id: "05",
        art: "shop",
        slug: "fortnite",
        category: "WEB / API",
        tags: ["JavaScript", "Vite", "API"],
        title: "Fortnite daily shop",
        description:
          "A web app that shows the Fortnite daily shop from a public API: sections, cards with prices, saved favorites and a three-hour cache.",
        status: "",
        href: "https://github.com/chiissuu/fortnite-daily-shop",
      },
      {
        id: "06",
        art: "graph",
        slug: "instagram",
        category: "AUTOMATION",
        tags: ["Python", "Playwright", "CLI"],
        title: "Instagram Checker",
        description:
          "A Python script that compares followers and following from Instagram's official export to show who does not follow you back. Everything runs locally; online verification is optional.",
        status: "",
        href: "https://github.com/chiissuu/instagram-checker",
      },
    ],
  },
  services: {
    eyebrow: "Services",
    title: "Services",
    intro: "Technical and visual work for businesses that need to get both parts right.",
    items: [
      "Technology process automation for companies",
      "Commercial, visual, and aesthetic websites",
      "Prior technical and visual guidance",
      "Mandatory personal audit with the client before development, to understand the problem, reduce errors, and align expectations",
      "Extra recommendations on structure, design, communication, and technical feasibility",
    ],
    cta: "See all services",
    page: {
      eyebrow: "Professional services",
      title: "Services",
      intro:
        "Full-stack web development, process automation, and technical/visual guidance for businesses.",
      articles: [
        {
          title: "Technology process automation",
          text: "Automating repetitive tasks, integrations, and internal workflows to reduce manual work.",
          tags: ["Automation", "Processes", "Systems"],
          art: "flow",
        },
        {
          title: "Commercial and visual websites",
          text: "Websites with a clear structure, built to present services or products with a polished aesthetic.",
          tags: ["Web", "UI", "Business"],
          art: "web",
        },
        {
          title: "Technical/visual audit and guidance",
          text: "A mandatory prior session to understand the real problem before proposing a technical or visual solution.",
          tags: ["Audit", "Consulting", "Strategy"],
          art: "audit",
        },
      ],
      form: {
        title: "Tell me about your project",
        submitIdle: "Send request",
        submitLoading: "Sending…",
        submitSuccess: "Form ready. Real submission will be connected soon.",
        submitError: "Check the marked fields before continuing.",
        fields: {
          name: "Name",
          email: "Email",
          company: "Company / project",
          serviceType: "Service type",
          serviceOptions: [
            "Process automation",
            "Commercial / visual website",
            "Audit and guidance",
            "Other",
          ],
          budget: "Estimated budget",
          timeline: "Approximate timeline",
          problem: "Problem description",
          message: "Additional message",
        },
      },
    },
  },
  tools: {
    eyebrow: "Tools",
    title: "Useful personal tools",
    intro: "Small personal tools I'm building and publishing little by little.",
    cta: "See tools",
    page: {
      eyebrow: "Personal utilities",
      title: "Tools",
      seo: {
        title: "Tools",
        description:
          "Free video and image tools that work in your browser. Nothing is uploaded to any server.",
      },
      intro: "Tools that run in your browser: your files are never uploaded to any server. Each one loads only what it needs when you open it, so this page and the home page stay light.",
      backLabel: "← All tools",
      items: [
        {
          title: "Video converter to MP3 / MP4",
          status: "Available",
          text:
            "Extract a video's audio as MP3 or convert it to a compatible MP4. Everything runs in your browser — nothing is uploaded to any server.",
          tags: ["Video", "Audio", "Local"],
          cta: "Open converter",
          state: "available",
          category: "Video",
          featured: true,
          art: "video",
          href: "/en/tools/video-converter/",
        },
        {
          title: "Image background remover",
          status: "Available",
          text:
            "Remove the background from a photo and download a transparent PNG. An AI model (MODNet) runs in your browser: the image never leaves your device.",
          tags: ["Image", "AI", "Local"],
          cta: "Open background remover",
          state: "available",
          category: "Image",
          featured: true,
          art: "image",
          href: "/en/tools/background-remover/",
        },
      ],
    },
  },
  servicesTools: {
    services: {
      title: "Services",
      titleImage: {
        src: "/assets/images/section-title-services-en.webp",
        width: 2000,
        height: 1145,
        crop: { x: 91, y: 360, width: 1831, height: 491 },
      },
      description: [
        { text: "I combine " },
        { text: "technical development", strong: true },
        { text: " and " },
        { text: "visual judgment", strong: true },
        { text: ": I automate tasks you still do by hand and build your business's website, from the code to the design." },
      ],
      process: {
        title: "How I work",
        steps: [
          {
            title: "Prior guidance",
            text: "What you need is assessed, technically and visually, before a single line is written.",
          },
          {
            title: "Mandatory audit",
            text: "A session with you to understand the problem, reduce errors and align expectations.",
          },
          {
            title: "Development",
            text: "The automation or the website, built on what was agreed in the audit.",
          },
          {
            title: "Recommendations",
            text: "Additional suggestions on structure, design, communication and technical feasibility.",
          },
        ],
      },
      ctaLabel: "Tell me about your project",
    },
    tools: {
      title: "Tools",
      titleImage: {
        src: "/assets/images/section-title-tools-es.webp",
        width: 2000,
        height: 1145,
        crop: { x: 535, y: 407, width: 965, height: 414 },
      },
      description:
        "Small personal tools that start from concrete needs: simple, accessible and transparent. The collection grows little by little.",
      catalog: {
        filterFeatured: "Featured",
        filterAll: "All",
        categoriesLabel: "Filter by category",
        moreLabel: "Show all ({n})",
        lessLabel: "Show less",
        emptyLabel: "No tools match this filter.",
        count: { tools: ["tool", "tools"], available: ["available", "available"] },
      },
      ctaLabel: "See all tools",
      href: "/en/tools/",
    },
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's talk about your next idea",
    titleImage: {
      src: "/assets/images/section-title-contact-en.webp",
      width: 2000,
      height: 1145,
      crop: { x: 108, y: 333, width: 1804, height: 542 },
    },
    text: "If you have a project, an offer or a question about anything you've seen here, write to me.",
    directTitle: "Write to me directly",
    emailIntro: "The quickest way: I reply from this address.",
    emailButton: "Send an email",
    copyLabel: "Copy",
    copiedLabel: "Copied",
    channelsLabel: "You can also find me on",
    formTitle: "Or leave me a message",
    links: {
      email: "jesusleonromero233@gmail.com",
      cv: "/assets/cv/CV-Jesus-Leon-Romero-EN.pdf",
      cvButton: "View CV",
      cvAria: "View CV (PDF, opens in a new tab)",
      github: "https://github.com/chiissuu",
      githubLabel: "GitHub",
      linktree: "https://linktr.ee/chiissuu",
      linktreeLabel: "Social Links",
      linkedin: "https://www.linkedin.com/in/jesusleonromero/",
      linkedinLabel: "LinkedIn",
      linkedinTooltip: "Link not yet available",
    },
    form: {
      notice: "On sending, your mail app opens with the message already prepared; nothing is stored on any server.",
      submitIdle: "Send message",
      submitLoading: "Preparing…",
      submitSuccess: "Your mail app will open with the message prepared. If it doesn't, copy my email with the button next to it.",
      submitError: "Check the marked fields before continuing.",
      fields: {
        name: "Name",
        email: "Email",
        reason: "Reason",
        reasonOptions: ["Collaboration", "Project", "Question", "Other"],
        message: "Message",
      },
    },
  },
  faq: {
    eyebrow: "FAQ",
    title: "Frequently Asked Questions",
    titleImage: {
      src: "/assets/images/section-title-faq-es.webp",
      width: 2000,
      height: 1145,
      crop: { x: 692, y: 423, width: 621, height: 416 },
    },
    lead: "What people usually ask before we start.",
    items: [
      {
        q: "Do you have professional experience?",
        a: "Not in a professional role yet — this portfolio focuses on academic and personal projects while I finish my degree.",
        link: { label: "See my projects", href: "#projects" },
      },
      {
        q: "What technologies do you use?",
        a: "Mostly Python, JavaScript and TypeScript, with Astro and React for the web, and databases such as MongoDB, Redis or Neo4j. The full stack is in \"My work stack\".",
        link: { label: "See my stack", href: "#stack" },
      },
      {
        q: "How do we start a project?",
        a: "With prior guidance and a mandatory personal audit with you, to understand the problem properly, reduce errors and align expectations before building.",
        link: { label: "See how I work", href: "#services" },
      },
      {
        q: "Are you available for freelance work?",
        a: "I'm open to talking about projects: tell me what you need and we'll see together whether it fits my availability.",
        link: { label: "Write to me", href: "#contact" },
      },
      {
        q: "Can I see your graphic design work?",
        a: "Yes — you can see some of my work in my design archive on Google Drive.",
        link: { label: "Open the design archive", href: "https://drive.google.com/drive/folders/1e5ltPjqbFB5bYeWJhEbrtPfGYHE3329-?usp=sharing" },
      },
      {
        q: "Does the video converter upload my files to a server?",
        a: "No. Everything is processed in your browser; neither the video nor the audio leaves your device.",
        link: { label: "See the tools", href: "#tools" },
      },
      {
        q: "What's the best way to contact you?",
        a: "Email is the most direct channel: use the button in the Contact section or leave me a message in the form.",
        link: { label: "Go to Contact", href: "#contact" },
      },
    ],
    more: {
      text: "Your question isn't here?",
      linkLabel: "Write to me",
      href: "#contact",
    },
  },
  closing: {
    text: "Thanks for making it this far.",
    signature: "— chiissuu",
    topLabel: "Back to top",
  },
  videoConverter: {
    seo: {
      title: "Video converter to MP3/MP4",
      description:
        "Extract audio as MP3 or convert your video to a compatible MP4, entirely in your browser. Nothing is uploaded to any server.",
    },
    eyebrow: "Tools",
    title: "Video converter",
    intro: "Extract the audio as MP3 or convert your video to MP4.",
    notes: [
      "MP3 at 128, 192 or 256 kbps. The MP4 uses H.264 and AAC, which almost every device plays.",
      "Accepts MP4, WebM, MOV, MKV, AVI, M4V and OGV, up to 200 MB and 15 minutes.",
      "You see the progress and can cancel. The first time it downloads the engine (FFmpeg), about 10 MB.",
      "Private: the video is processed in your browser and is never uploaded to any server.",
      "Only use files you own or have permission to use.",
    ],
    labels: {
      error: "Error",
      warning: "Notice",
    },
    dropzone: {
      label: "Drag a video here or click to select one",
      hint: "Common video formats · 200 MB maximum · 15 minutes maximum",
      button: "Select file",
      example: "Try an example",
      exampleError: "The example could not be loaded. Try again.",
      dragActive: "Drop the file to load it",
    },
    fileInfo: {
      name: "Name",
      size: "Size",
      duration: "Duration",
      format: "Original format",
      unknownDuration: "Not available",
    },
    output: {
      label: "Output format",
      mp3: "MP3 (audio only)",
      mp4: "MP4 (compatible video)",
      bitrateLabel: "Audio quality",
      bitrate128: "128 kbps",
      bitrate192: "192 kbps (recommended)",
      bitrate256: "256 kbps",
    },
    actions: {
      convert: "Start conversion",
      cancel: "Cancel",
      download: "Download file",
      reset: "Convert another file",
    },
    status: {
      loadingEngine: "Downloading and starting the local conversion engine (first time only)…",
      converting: "Converting…",
      done: "Conversion complete.",
      cancelled: "Conversion cancelled.",
    },
    errors: {
      tooLarge: "The file exceeds the maximum allowed size (200 MB).",
      tooLong: "The video exceeds the maximum allowed duration (15 minutes).",
      unsupportedFormat:
        "This file doesn't look like a supported video. Try MP4, WebM, MOV, MKV, or AVI.",
      emptyFile: "The file is empty or could not be read.",
      metadataUnreadable:
        "Your browser couldn't read this video's metadata. The format may not be supported.",
      engineLoadFailed:
        "Couldn't load the local conversion engine. Check your connection and try again.",
      conversionFailed: "Something went wrong during conversion. Try another file.",
      noAudio: "This video has no sound, so there is no audio to extract. You can convert it to MP4.",
      alreadyConverting: "A conversion is already in progress.",
    },
    memoryWarning:
      "This file is large for a mobile or low-memory device. Conversion may be slow or fail.",
  },
  backgroundRemover: {
    seo: {
      title: "Image background remover",
      description:
        "Remove the background from a photo and download a transparent PNG, entirely in your browser. Nothing is uploaded to any server.",
    },
    eyebrow: "Tools",
    title: "Background remover",
    intro: "Remove a photo's background and download a transparent PNG.",
    notes: [
      "Works best with portraits and photos of people.",
      "It uses an AI model (MODNet). The first time it downloads about 10 MB.",
      "Accepts JPG, PNG and WebP up to 20 MB. The PNG is at most 4096 px on its longest side.",
      "Private: the image is processed in your browser and is never uploaded to any server.",
      "Only use images you own or have permission to use.",
    ],
    labels: {
      error: "Error",
      warning: "Notice",
    },
    dropzone: {
      label: "Drag an image here or click to select one",
      hint: "JPG, PNG or WebP · Max 20 MB · Works best with people",
      button: "Select image",
      example: "Try an example",
      exampleError: "The example could not be loaded. Try again.",
      dragActive: "Drop the image to load it",
    },
    actions: {
      remove: "Remove the background",
      download: "Download PNG",
      reset: "Try another image",
    },
    status: {
      loadingEngine: "Downloading the model, about 10 MB (first time only)…",
      processing: "Removing the background…",
      done: "Done: the background has been removed.",
      nothingFound: "No person was found, so the PNG came out almost empty. Try a photo where someone is clearly visible.",
    },
    preview: {
      original: "Original",
      result: "No background",
    },
    errors: {
      tooLarge: "The image exceeds the maximum allowed size (20 MB).",
      unsupportedFormat: "This file doesn't look like a supported image. Try JPG, PNG or WebP.",
      emptyFile: "The file is empty or could not be read.",
      decodeFailed: "Your browser could not read this image. Try another file.",
      heic: "iPhone HEIC photos can't be opened here. Save or share it as JPG and try again.",
      engineLoadFailed:
        "The local model could not be loaded. Check your connection and try again.",
      processingFailed:
        "Something went wrong while removing the background. Try another image or a smaller one.",
    },
    fileSuffix: "no-background",
    credits: "MODNet model (Apache-2.0 licence) running on ONNX Runtime Web.",
  },
  notFound: {
    seo: {
      title: "Page not found",
      description: "The page you are looking for does not exist or has moved.",
    },
    eyebrow: "Error 404",
    title: "The path ends here",
    text: "The page you are looking for does not exist or has moved. Head back home and follow the thread from there.",
    cta: "Back to home",
  },
};

// Tools with their own file (src/content/tools/) add their cards here.
es.tools.page.items.push(...toolCards("es"));
en.tools.page.items.push(...toolCards("en"));

export const content = { es, en };
