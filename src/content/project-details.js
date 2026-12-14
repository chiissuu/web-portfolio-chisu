// The project sheets (src/components/ProjectSheets.astro): what opens when a
// project card is clicked. Keys match the `slug` of each project in site.js; a
// project without an entry here keeps linking straight to its repository.
// The figures come from each repository's README: update them together.

const kaggle = {
  cats: "https://www.kaggle.com/code/chiissuu/cyd-jesus-leon-romero-atienza",
  spam: "https://www.kaggle.com/code/chiissuu/nlp-jesus-leon-romero-atienza",
  lyrics: "https://www.kaggle.com/code/chiissuu/proj-jesus-leon-romero-atienza",
};

const repo = {
  cats: "https://github.com/chiissuu/cats-vs-dogs-cnn-transfer-learning",
  spam: "https://github.com/chiissuu/spam-classification-nlp-transformers",
  lyrics: "https://github.com/chiissuu/lyrics-music-genre-classification",
  restaurant: "https://github.com/chiissuu/Restaurant-Ordering-Platform",
  fortnite: "https://github.com/chiissuu/fortnite-daily-shop",
  instagram: "https://github.com/chiissuu/instagram-checker",
};

const links = (slug, github, notebook) => [
  { kind: "github", label: github, href: repo[slug] },
  ...(kaggle[slug] ? [{ kind: "kaggle", label: notebook, href: kaggle[slug] }] : []),
];

const es = {
  ui: {
    close: "Cerrar la ficha",
    share: "Compartir",
    copied: "Enlace copiado",
    decision: "Qué decidí",
    learned: "Qué aprendí",
    tech: "Tecnologías",
    chosen: "elegido",
    chosenNote: "Resaltado: el modelo elegido.",
  },
  items: {
    cats: {
      context: "Práctica de IA · Kaggle",
      summary:
        "Distinguir perros de gatos a partir de 25.000 imágenes, comparando redes entrenadas desde cero con aprendizaje por transferencia.",
      figures: [
        { value: "98,72%", label: "accuracy en validación" },
        { value: "91,0%", label: "Public Score en Kaggle" },
        { value: "80,33%", label: "en 300 imágenes suplementarias" },
      ],
      table: {
        title: "Cuatro experimentos",
        columns: ["Modelo", "Validación", "Pérdida"],
        rows: [
          ["E0 · CNN de la plantilla, desde cero", "69,28%", "2,044"],
          ["E1 · CNN propia, 160.322 parámetros", "70,80%", "0,552"],
          ["E2 · VGG16 congelada y clasificador nuevo", "98,72%", "0,034"],
          ["E3 · E2 con aumento de datos", "98,74%", "0,035"],
        ],
        chosen: 2,
      },
      decision:
        "Elegí E2: su accuracy es prácticamente igual a la de E3, con menor pérdida y mejor resultado en las imágenes suplementarias.",
      learned: [
        "La red entrenada desde cero tiene sobreajuste: 98,56% en entrenamiento frente a 69,28% en validación.",
        "El aprendizaje por transferencia es, con diferencia, el salto más grande.",
      ],
      tech: ["Python", "TensorFlow", "Keras", "VGG16", "NumPy", "pandas", "Matplotlib"],
      links: links("cats", "Ver en GitHub", "Ver en Kaggle"),
    },
    spam: {
      context: "Práctica de IA · Kaggle",
      summary:
        "Separar el spam de los mensajes legítimos en 7.097 ejemplos, con solo un 25% de spam. La métrica es el MCC, que va de −1 a 1 y tiene en cuenta los aciertos y errores de las dos clases.",
      figures: [
        { value: "0,900", label: "MCC privado en Kaggle" },
        { value: "0,910", label: "MCC público en Kaggle" },
        { value: "96,06%", label: "accuracy en validación" },
      ],
      table: {
        title: "Seis experimentos (MCC)",
        columns: ["Modelo", "Valid.", "Público", "Privado"],
        rows: [
          ["E0 · Bolsa de palabras y regresión logística", "0,835", "0,847", "0,857"],
          ["E1 · Embeddings y promedio", "0,814", "0,831", "0,817"],
          ["E2 · Dos capas BiLSTM", "0,899", "0,823", "0,816"],
          ["E3 · BiLSTM con atención", "0,838", "0,864", "0,867"],
          ["E4 · DistilBERT con ajuste fino", "0,897", "0,910", "0,900"],
          ["E5 · RoBERTa con ajuste fino*", "0,909", "0,919", "0,896"],
        ],
        chosen: 4,
        note: "* E5 se envió fuera de plazo.",
      },
      decision:
        "Elegí DistilBERT, mi mejor envío dentro de plazo. El MCC privado se conoció tras el cierre y lo confirmó: es el mayor de los seis.",
      learned: [
        "Una bolsa de palabras es una referencia rápida que en Kaggle supera a dos redes más complejas.",
        "La mejora de las BiLSTM en validación no se mantuvo en Kaggle.",
      ],
      tech: ["Python", "scikit-learn", "TensorFlow", "PyTorch", "Hugging Face", "DistilBERT", "RoBERTa"],
      links: links("spam", "Ver en GitHub", "Ver en Kaggle"),
    },
    lyrics: {
      context: "Proyecto final de IA · Kaggle",
      summary:
        "Adivinar el género de una canción solo con su letra: 53.882 letras en inglés y seis géneros muy desiguales (Rock es casi el 40% y Dance poco más del 3%). Por eso la métrica es el F1 macro, donde los seis pesan igual.",
      figures: [
        { value: "0,501", label: "F1 macro en test" },
        { value: "0,612", label: "accuracy en test" },
        { value: "0,85", label: "F1 en Hip Hop" },
      ],
      table: {
        title: "Siete experimentos",
        columns: ["Modelo", "F1 valid.", "F1 test", "Tiempo"],
        rows: [
          ["E0 · TF-IDF y regresión logística", "0,471", "0,474", "69 s"],
          ["E1 · Embeddings y promedio", "0,380", "0,385", "19 s"],
          ["E2 · CNN 1D", "0,401", "0,405", "51 s"],
          ["E3 · DistilBERT, 256 tokens", "0,430", "0,450", "1.197 s"],
          ["E4 · DistilBERT, 512 tokens", "0,443", "0,462", "2.400 s"],
          ["E5 · TF-IDF de palabras y caracteres, SVM lineal", "0,498", "0,501", "197 s"],
          ["E6 · Embeddings de frases y regresión logística", "0,398", "0,401", "601 s"],
        ],
        chosen: 5,
        note: "Los tiempos no miden exactamente lo mismo: la comparación de coste es orientativa.",
      },
      decision: "Elegí el SVM lineal por tener el mejor F1 macro de validación, y además entrena mucho antes que DistilBERT.",
      learned: [
        "Más complejidad no significa mejores resultados: un modelo clásico bien ajustado gana a DistilBERT.",
        "La etiqueta es el género del artista, no el de la canción, y eso limita a cualquier modelo.",
      ],
      tech: ["Python", "scikit-learn", "PyTorch", "Hugging Face", "DistilBERT", "Sentence-Transformers"],
      links: links("lyrics", "Ver en GitHub", "Ver en Kaggle"),
    },
    restaurant: {
      context: "Proyecto universitario en equipo",
      summary:
        "Una plataforma de pedidos en Java al estilo de Uber Eats o Glovo: comidas personalizables, varios métodos de entrega y seguimiento del pedido, con un diseño fácil de ampliar.",
      figures: [
        { value: "7", label: "patrones de diseño" },
        { value: "3", label: "personas en el equipo" },
      ],
      table: {
        title: "Para qué sirve cada patrón",
        columns: ["Patrón", "Qué resuelve"],
        rows: [
          ["Factory Method", "Crea pizzas, hamburguesas, ensaladas y bebidas."],
          ["Decorator", "Añade ingredientes y extras sin tocar el producto."],
          ["State", "Lleva el pedido de pendiente a entregado o cancelado."],
          ["Strategy", "Calcula precio y entrega según el tipo de pedido."],
          ["Observer", "Avisa al cliente de lo que pasa con su pedido."],
          ["Singleton", "Un único gestor de notificaciones."],
          ["Facade", "Simplifica crear menús y gestionar pedidos."],
        ],
        text: true,
      },
      tech: ["Java", "POO", "UML", "Patrones de diseño"],
      links: links("restaurant", "Ver en GitHub"),
    },
    fortnite: {
      context: "Desarrollo web · U-tad",
      summary:
        "La tienda diaria de Fortnite ordenada por secciones, a partir de una API pública, sin pedirle datos más veces de las necesarias.",
      figures: [
        { value: "3 h", label: "de caché en el navegador" },
        { value: "1 min", label: "mínimo entre actualizaciones" },
        { value: "15 s", label: "de espera máxima por petición" },
      ],
      list: {
        title: "Qué hace",
        items: [
          "Tarjetas con imagen, tipo y precio; cada lote es una sola oferta.",
          "Favoritos de la tienda del día, guardados en el navegador.",
          "Estados de carga, error y tienda vacía, con reintento.",
          "Se puede usar con teclado y en pantallas pequeñas.",
        ],
      },
      decision:
        "Los favoritos se reinician con la tienda: guardar algo que ya no se vende no tenía sentido. Y cada lote se muestra entero, para no confundir su precio con el de cada objeto.",
      tech: ["HTML", "CSS", "JavaScript", "Vite", "Fortnite-API"],
      links: links("fortnite", "Ver en GitHub"),
    },
    instagram: {
      context: "Herramienta de línea de comandos",
      summary:
        "Saber quién no te sigue de vuelta a partir de la exportación oficial de tus datos de Instagram, sin iniciar sesión en ningún sitio.",
      figures: [
        { value: "3", label: "formatos: TXT, CSV y JSON" },
        { value: "3.9+", label: "versión de Python" },
        { value: "0", label: "contraseñas que pide" },
      ],
      list: {
        title: "Cómo funciona",
        items: [
          "Descargas de Instagram el archivo de seguidores y seguidos.",
          "Lo copias junto al script y lo ejecutas.",
          "Obtienes la lista de quienes no te siguen, con su enlace.",
          "Si quieres, comprueba en un navegador qué cuentas ya no existen.",
        ],
      },
      decision:
        "El análisis es local y la comprobación en línea es opcional: abre cada perfil sin sesión iniciada, despacio, y se detiene si Instagram empieza a bloquear.",
      tech: ["Python", "Playwright", "CLI"],
      links: [
        ...links("instagram", "Ver en GitHub"),
        { kind: "demo", label: "Demo con datos falsos", href: `${repo.instagram}/tree/demo` },
      ],
    },
  },
};

const en = {
  ui: {
    close: "Close the project sheet",
    share: "Share",
    copied: "Link copied",
    decision: "What I chose",
    learned: "What I learned",
    tech: "Tech",
    chosen: "chosen",
    chosenNote: "Highlighted: the chosen model.",
  },
  items: {
    cats: {
      context: "AI coursework · Kaggle",
      summary:
        "Telling dogs from cats across 25,000 images, comparing networks trained from scratch with transfer learning.",
      figures: [
        { value: "98.72%", label: "validation accuracy" },
        { value: "91.0%", label: "Kaggle public score" },
        { value: "80.33%", label: "on 300 extra images" },
      ],
      table: {
        title: "Four experiments",
        columns: ["Model", "Validation", "Loss"],
        rows: [
          ["E0 · Template CNN, from scratch", "69.28%", "2.044"],
          ["E1 · Custom CNN, 160,322 parameters", "70.80%", "0.552"],
          ["E2 · Frozen VGG16 with a new classifier", "98.72%", "0.034"],
          ["E3 · E2 with data augmentation", "98.74%", "0.035"],
        ],
        chosen: 2,
      },
      decision:
        "I chose E2: its accuracy is practically the same as E3, with lower loss and a better result on the extra images.",
      learned: [
        "The network trained from scratch overfits: 98.56% in training against 69.28% in validation.",
        "Transfer learning is by far the biggest jump.",
      ],
      tech: ["Python", "TensorFlow", "Keras", "VGG16", "NumPy", "pandas", "Matplotlib"],
      links: links("cats", "View on GitHub", "View on Kaggle"),
    },
    spam: {
      context: "AI coursework · Kaggle",
      summary:
        "Separating spam from legitimate messages in 7,097 examples, only 25% of them spam. The metric is MCC, which runs from −1 to 1 and weighs the hits and misses of both classes.",
      figures: [
        { value: "0.900", label: "private MCC on Kaggle" },
        { value: "0.910", label: "public MCC on Kaggle" },
        { value: "96.06%", label: "validation accuracy" },
      ],
      table: {
        title: "Six experiments (MCC)",
        columns: ["Model", "Valid.", "Public", "Private"],
        rows: [
          ["E0 · Bag of words and logistic regression", "0.835", "0.847", "0.857"],
          ["E1 · Embeddings and average", "0.814", "0.831", "0.817"],
          ["E2 · Two BiLSTM layers", "0.899", "0.823", "0.816"],
          ["E3 · BiLSTM with attention", "0.838", "0.864", "0.867"],
          ["E4 · Fine-tuned DistilBERT", "0.897", "0.910", "0.900"],
          ["E5 · Fine-tuned RoBERTa*", "0.909", "0.919", "0.896"],
        ],
        chosen: 4,
        note: "* E5 was submitted after the deadline.",
      },
      decision:
        "I chose DistilBERT, my best submission within the deadline. The private MCC, known after closing, confirmed it: the highest of the six.",
      learned: [
        "A bag of words is a quick baseline that beats two more complex networks on Kaggle.",
        "The BiLSTMs' validation gain did not carry over to Kaggle.",
      ],
      tech: ["Python", "scikit-learn", "TensorFlow", "PyTorch", "Hugging Face", "DistilBERT", "RoBERTa"],
      links: links("spam", "View on GitHub", "View on Kaggle"),
    },
    lyrics: {
      context: "AI final project · Kaggle",
      summary:
        "Guessing a song's genre from its lyrics alone: 53,882 lyrics in English and six very uneven genres (Rock is almost 40%, Dance just over 3%). That is why the metric is macro F1, where all six weigh the same.",
      figures: [
        { value: "0.501", label: "macro F1 on test" },
        { value: "0.612", label: "accuracy on test" },
        { value: "0.85", label: "F1 for Hip Hop" },
      ],
      table: {
        title: "Seven experiments",
        columns: ["Model", "Valid. F1", "Test F1", "Time"],
        rows: [
          ["E0 · TF-IDF and logistic regression", "0.471", "0.474", "69 s"],
          ["E1 · Embeddings and average", "0.380", "0.385", "19 s"],
          ["E2 · 1D CNN", "0.401", "0.405", "51 s"],
          ["E3 · DistilBERT, 256 tokens", "0.430", "0.450", "1,197 s"],
          ["E4 · DistilBERT, 512 tokens", "0.443", "0.462", "2,400 s"],
          ["E5 · Word and character TF-IDF, linear SVM", "0.498", "0.501", "197 s"],
          ["E6 · Sentence embeddings and logistic regression", "0.398", "0.401", "601 s"],
        ],
        chosen: 5,
        note: "The times do not measure exactly the same thing: the cost comparison is indicative.",
      },
      decision: "I chose the linear SVM for the best validation macro F1, and it also trains far sooner than DistilBERT.",
      learned: [
        "More complexity does not mean better results: a well tuned classic model beats DistilBERT.",
        "The label is the artist's genre, not the song's, which limits any model.",
      ],
      tech: ["Python", "scikit-learn", "PyTorch", "Hugging Face", "DistilBERT", "Sentence-Transformers"],
      links: links("lyrics", "View on GitHub", "View on Kaggle"),
    },
    restaurant: {
      context: "Team university project",
      summary:
        "A Java ordering platform in the style of Uber Eats or Glovo: custom meals, several delivery methods and order tracking, with a design that is easy to extend.",
      figures: [
        { value: "7", label: "design patterns" },
        { value: "3", label: "people in the team" },
      ],
      table: {
        title: "What each pattern does",
        columns: ["Pattern", "What it solves"],
        rows: [
          ["Factory Method", "Creates pizzas, burgers, salads and drinks."],
          ["Decorator", "Adds ingredients and extras without changing the product."],
          ["State", "Takes the order from pending to delivered or cancelled."],
          ["Strategy", "Works out price and delivery for each order type."],
          ["Observer", "Tells the customer what is happening with the order."],
          ["Singleton", "A single notification manager."],
          ["Facade", "Simplifies building menus and handling orders."],
        ],
        text: true,
      },
      tech: ["Java", "OOP", "UML", "Design patterns"],
      links: links("restaurant", "View on GitHub"),
    },
    fortnite: {
      context: "Web development · U-tad",
      summary:
        "The Fortnite daily shop arranged by sections, from a public API, without asking it for data more often than needed.",
      figures: [
        { value: "3 h", label: "of browser cache" },
        { value: "1 min", label: "minimum between refreshes" },
        { value: "15 s", label: "maximum wait per request" },
      ],
      list: {
        title: "What it does",
        items: [
          "Cards with image, type and price; each bundle is one offer.",
          "Favorites for the day's shop, saved in the browser.",
          "Loading, error and empty states, with retry.",
          "Works with a keyboard and on small screens.",
        ],
      },
      decision:
        "Favorites reset with the shop: saving something no longer on sale made no sense. And each bundle is shown whole, so its price is not mistaken for each item's.",
      tech: ["HTML", "CSS", "JavaScript", "Vite", "Fortnite-API"],
      links: links("fortnite", "View on GitHub"),
    },
    instagram: {
      context: "Command line tool",
      summary:
        "Finding out who does not follow you back from the official export of your Instagram data, without signing in anywhere.",
      figures: [
        { value: "3", label: "formats: TXT, CSV and JSON" },
        { value: "3.9+", label: "Python version" },
        { value: "0", label: "passwords it asks for" },
      ],
      list: {
        title: "How it works",
        items: [
          "Download your followers and following file from Instagram.",
          "Copy it next to the script and run it.",
          "Get the list of who does not follow you, with links.",
          "Optionally, it checks in a browser which accounts no longer exist.",
        ],
      },
      decision:
        "The analysis is local and the online check is optional: it opens each profile without signing in, slowly, and stops if Instagram starts blocking.",
      tech: ["Python", "Playwright", "CLI"],
      links: [
        ...links("instagram", "View on GitHub"),
        { kind: "demo", label: "Demo with fake data", href: `${repo.instagram}/tree/demo` },
      ],
    },
  },
};

export const projectDetails = { es, en };
